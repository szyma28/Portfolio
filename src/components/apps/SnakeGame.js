'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './SnakeGame.module.css';

const GRID_SIZE = 20;
const BOARD_SIZE = 440;
const CELL_SIZE = BOARD_SIZE / GRID_SIZE;
const MAX_DIRECTION_QUEUE = 3;
const STARTING_SNAKE = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
  { x: 7, y: 10 },
];
const STARTING_FOOD = { x: 14, y: 10 };
const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
const KEY_DIRECTIONS = {
  ArrowUp: DIRECTIONS.up,
  w: DIRECTIONS.up,
  W: DIRECTIONS.up,
  ArrowDown: DIRECTIONS.down,
  s: DIRECTIONS.down,
  S: DIRECTIONS.down,
  ArrowLeft: DIRECTIONS.left,
  a: DIRECTIONS.left,
  A: DIRECTIONS.left,
  ArrowRight: DIRECTIONS.right,
  d: DIRECTIONS.right,
  D: DIRECTIONS.right,
};

function createFood(snake) {
  const occupied = new Set(snake.map(({ x, y }) => `${x}:${y}`));
  const available = [];

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      if (!occupied.has(`${x}:${y}`)) available.push({ x, y });
    }
  }

  return available[Math.floor(Math.random() * available.length)] ?? null;
}

function isOpposite(nextDirection, currentDirection) {
  return (
    nextDirection.x + currentDirection.x === 0
    && nextDirection.y + currentDirection.y === 0
  );
}

function isSameDirection(nextDirection, currentDirection) {
  return (
    nextDirection.x === currentDirection.x
    && nextDirection.y === currentDirection.y
  );
}

function drawSnakeFace(context, centerX, centerY, direction) {
  const perpendicular = { x: -direction.y, y: direction.x };
  const forwardOffset = 3.5;
  const eyeGap = 4.2;

  [-1, 1].forEach((side) => {
    const eyeX = centerX + direction.x * forwardOffset + perpendicular.x * eyeGap * side;
    const eyeY = centerY + direction.y * forwardOffset + perpendicular.y * eyeGap * side;

    context.fillStyle = '#ffffff';
    context.beginPath();
    context.arc(eyeX, eyeY, 2.55, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = '#302652';
    context.beginPath();
    context.arc(
      eyeX + direction.x * 0.75,
      eyeY + direction.y * 0.75,
      1.2,
      0,
      Math.PI * 2,
    );
    context.fill();
  });
}

function cloneSnake(snake) {
  return snake.map((segment) => ({ ...segment }));
}

function drawFruit(context, food, opacity = 1) {
  if (!food || opacity <= 0) return;

  const centerX = food.x * CELL_SIZE + CELL_SIZE / 2;
  const centerY = food.y * CELL_SIZE + CELL_SIZE / 2;
  const fruit = context.createRadialGradient(
    centerX - 3,
    centerY - 5,
    1,
    centerX,
    centerY,
    CELL_SIZE * 0.36,
  );
  fruit.addColorStop(0, '#ffbdc8');
  fruit.addColorStop(0.32, '#ff6f8c');
  fruit.addColorStop(1, '#e83f6d');

  context.save();
  context.globalAlpha = opacity;
  context.shadowColor = 'rgba(232, 63, 109, 0.3)';
  context.shadowBlur = 9;
  context.fillStyle = fruit;
  context.beginPath();
  context.arc(centerX, centerY + 1, CELL_SIZE * 0.31, 0, Math.PI * 2);
  context.fill();
  context.shadowBlur = 0;

  context.strokeStyle = '#784c3a';
  context.lineWidth = 2;
  context.lineCap = 'round';
  context.beginPath();
  context.moveTo(centerX, centerY - 5);
  context.quadraticCurveTo(centerX + 1, centerY - 10, centerX + 4, centerY - 11);
  context.stroke();

  context.fillStyle = '#4bc291';
  context.beginPath();
  context.ellipse(centerX + 6, centerY - 10, 4, 2.3, -0.45, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

export default function SnakeGame() {
  const gameRef = useRef(null);
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const snakeRef = useRef(STARTING_SNAKE.map((segment) => ({ ...segment })));
  const previousSnakeRef = useRef(STARTING_SNAKE.map((segment) => ({ ...segment })));
  const foodRef = useRef({ ...STARTING_FOOD });
  const foodTransitionRef = useRef({
    from: { ...STARTING_FOOD },
    to: { ...STARTING_FOOD },
    changed: false,
  });
  const directionRef = useRef(DIRECTIONS.right);
  const directionQueueRef = useRef([]);
  const swipeStartRef = useRef(null);
  const statusRef = useRef('ready');
  const scoreRef = useRef(0);
  const highScoreRef = useRef(0);

  const [status, setStatus] = useState('ready');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const updateStatus = useCallback((nextStatus) => {
    statusRef.current = nextStatus;
    setStatus(nextStatus);
  }, []);

  const draw = useCallback((progress = 1) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!contextRef.current) {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(BOARD_SIZE * pixelRatio);
      canvas.height = Math.round(BOARD_SIZE * pixelRatio);
      const context = canvas.getContext('2d', { alpha: true });
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      contextRef.current = context;
    }

    const context = contextRef.current;
    context.clearRect(0, 0, BOARD_SIZE, BOARD_SIZE);

    const previousSnake = previousSnakeRef.current;
    const currentSnake = snakeRef.current;
    const renderedSnake = currentSnake.map((segment, index) => {
      const previous = previousSnake[index] ?? previousSnake.at(-1) ?? segment;
      return {
        x: previous.x + (segment.x - previous.x) * progress,
        y: previous.y + (segment.y - previous.y) * progress,
      };
    });

    if (renderedSnake.length > 1) {
      const bodyGradient = context.createLinearGradient(0, 0, BOARD_SIZE, BOARD_SIZE);
      bodyGradient.addColorStop(0, '#8b7dff');
      bodyGradient.addColorStop(0.55, '#6558ed');
      bodyGradient.addColorStop(1, '#4b9cf7');

      context.save();
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.lineWidth = CELL_SIZE * 0.64;
      context.shadowColor = 'rgba(92, 72, 201, 0.2)';
      context.shadowBlur = 9;
      context.strokeStyle = bodyGradient;
      context.beginPath();
      renderedSnake.forEach((segment, index) => {
        const centerX = segment.x * CELL_SIZE + CELL_SIZE / 2;
        const centerY = segment.y * CELL_SIZE + CELL_SIZE / 2;
        if (index === 0) context.moveTo(centerX, centerY);
        else context.lineTo(centerX, centerY);
      });
      context.stroke();
      context.restore();

      renderedSnake.slice(1).forEach((segment) => {
        const centerX = segment.x * CELL_SIZE + CELL_SIZE / 2;
        const centerY = segment.y * CELL_SIZE + CELL_SIZE / 2;
        context.fillStyle = 'rgba(255, 255, 255, 0.18)';
        context.beginPath();
        context.arc(centerX - 2.5, centerY - 3.5, 1.7, 0, Math.PI * 2);
        context.fill();
      });
    }

    const foodTransition = foodTransitionRef.current;
    if (foodTransition.changed) {
      drawFruit(context, foodTransition.from, Math.max(0, 1 - progress * 2));
      drawFruit(context, foodTransition.to, Math.max(0, progress * 2 - 1));
    } else {
      drawFruit(context, foodRef.current);
    }

    const head = renderedSnake[0];
    if (head) {
      const centerX = head.x * CELL_SIZE + CELL_SIZE / 2;
      const centerY = head.y * CELL_SIZE + CELL_SIZE / 2;
      const headGradient = context.createRadialGradient(
        centerX - 4,
        centerY - 5,
        1,
        centerX,
        centerY,
        CELL_SIZE * 0.44,
      );
      headGradient.addColorStop(0, '#b9b2ff');
      headGradient.addColorStop(0.42, '#8174ff');
      headGradient.addColorStop(1, '#5d50df');

      context.shadowColor = 'rgba(80, 61, 190, 0.3)';
      context.shadowBlur = 15;
      context.fillStyle = headGradient;
      context.beginPath();
      context.arc(centerX, centerY, CELL_SIZE * 0.42, 0, Math.PI * 2);
      context.fill();
      context.shadowBlur = 0;
      drawSnakeFace(context, centerX, centerY, directionRef.current);
    }
  }, []);

  const resetGame = useCallback((startImmediately = false) => {
    snakeRef.current = cloneSnake(STARTING_SNAKE);
    previousSnakeRef.current = cloneSnake(STARTING_SNAKE);
    foodRef.current = { ...STARTING_FOOD };
    foodTransitionRef.current = {
      from: { ...STARTING_FOOD },
      to: { ...STARTING_FOOD },
      changed: false,
    };
    directionRef.current = DIRECTIONS.right;
    directionQueueRef.current = [];
    scoreRef.current = 0;
    setScore(0);
    updateStatus(startImmediately ? 'playing' : 'ready');
    requestAnimationFrame(() => draw(1));
    gameRef.current?.focus({ preventScroll: true });
  }, [draw, updateStatus]);

  const requestDirection = useCallback((nextDirection) => {
    if (statusRef.current === 'ready' || statusRef.current === 'gameover') {
      resetGame(true);
    } else if (statusRef.current === 'paused') {
      updateStatus('playing');
    }

    const directionQueue = directionQueueRef.current;
    const lastDirection = directionQueue.at(-1) ?? directionRef.current;

    if (
      directionQueue.length >= MAX_DIRECTION_QUEUE
      || isSameDirection(nextDirection, lastDirection)
      || isOpposite(nextDirection, lastDirection)
    ) {
      return;
    }

    directionQueueRef.current.push(nextDirection);
  }, [resetGame, updateStatus]);

  const togglePlaying = useCallback(() => {
    if (statusRef.current === 'ready' || statusRef.current === 'gameover') {
      resetGame(true);
      return;
    }

    if (statusRef.current === 'playing') {
      previousSnakeRef.current = cloneSnake(snakeRef.current);
      foodTransitionRef.current = {
        from: foodRef.current,
        to: foodRef.current,
        changed: false,
      };
      draw(1);
    }

    updateStatus(statusRef.current === 'playing' ? 'paused' : 'playing');
  }, [draw, resetGame, updateStatus]);

  const advanceGame = useCallback(() => {
    const nextDirection = directionQueueRef.current.shift();
    if (nextDirection) directionRef.current = nextDirection;

    const previousSnake = cloneSnake(snakeRef.current);
    const head = snakeRef.current[0];
    const nextHead = {
      x: head.x + directionRef.current.x,
      y: head.y + directionRef.current.y,
    };
    const hitWall = (
      nextHead.x < 0
      || nextHead.x >= GRID_SIZE
      || nextHead.y < 0
      || nextHead.y >= GRID_SIZE
    );
    const hitSnake = snakeRef.current.some(
      (segment) => segment.x === nextHead.x && segment.y === nextHead.y,
    );

    if (hitWall || hitSnake) {
      updateStatus('gameover');
      return;
    }

    const ateFood = (
      foodRef.current
      && nextHead.x === foodRef.current.x
      && nextHead.y === foodRef.current.y
    );
    const nextSnake = [nextHead, ...snakeRef.current];
    const previousFood = foodRef.current ? { ...foodRef.current } : null;

    if (ateFood) {
      scoreRef.current += 1;
      setScore(scoreRef.current);

      if (scoreRef.current > highScoreRef.current) {
        highScoreRef.current = scoreRef.current;
        setHighScore(scoreRef.current);
        localStorage.setItem('portfolio-snake-high-score', String(scoreRef.current));
      }

      foodRef.current = createFood(nextSnake);
      foodTransitionRef.current = {
        from: previousFood,
        to: foodRef.current ? { ...foodRef.current } : null,
        changed: true,
      };
      if (!foodRef.current) {
        updateStatus('gameover');
      }
    } else {
      nextSnake.pop();
      foodTransitionRef.current = {
        from: previousFood,
        to: previousFood,
        changed: false,
      };
    }

    previousSnakeRef.current = previousSnake;
    snakeRef.current = nextSnake;
  }, [updateStatus]);

  useEffect(() => {
    const savedScore = Number(localStorage.getItem('portfolio-snake-high-score') ?? 0);
    highScoreRef.current = Number.isFinite(savedScore) ? savedScore : 0;
    setHighScore(highScoreRef.current);
    draw();
    gameRef.current?.focus({ preventScroll: true });
  }, [draw]);

  useEffect(() => {
    if (status !== 'playing') return undefined;

    let animationFrame;
    let previousTime;
    let elapsedSinceStep = 0;

    advanceGame();

    const renderFrame = (time) => {
      if (previousTime === undefined) previousTime = time;
      const frameTime = Math.min(time - previousTime, 50);
      previousTime = time;
      elapsedSinceStep += frameTime;

      const stepDuration = Math.max(62, 118 - Math.floor(scoreRef.current / 4) * 7);
      if (elapsedSinceStep >= stepDuration) {
        elapsedSinceStep %= stepDuration;
        advanceGame();
      }

      if (statusRef.current !== 'playing') {
        draw(1);
        return;
      }

      draw(Math.min(elapsedSinceStep / stepDuration, 1));
      animationFrame = requestAnimationFrame(renderFrame);
    };

    animationFrame = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(animationFrame);
  }, [advanceGame, draw, status]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && statusRef.current === 'playing') {
        previousSnakeRef.current = cloneSnake(snakeRef.current);
        foodTransitionRef.current = {
          from: foodRef.current,
          to: foodRef.current,
          changed: false,
        };
        draw(1);
        updateStatus('paused');
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [draw, updateStatus]);

  const handleKeyDown = (event) => {
    const direction = KEY_DIRECTIONS[event.key];
    if (direction) {
      event.preventDefault();
      requestDirection(direction);
      return;
    }

    if (event.key === ' ') {
      event.preventDefault();
      togglePlaying();
    }

    if (event.key === 'r' || event.key === 'R') {
      event.preventDefault();
      resetGame(true);
    }
  };

  const handleSwipeStart = (event) => {
    if (!event.isPrimary) return;

    event.currentTarget.setPointerCapture?.(event.pointerId);
    swipeStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };
    gameRef.current?.focus({ preventScroll: true });
  };

  const requestSwipe = (event, minimumDistance = 18) => {
    const swipeStart = swipeStartRef.current;
    if (!swipeStart || swipeStart.pointerId !== event.pointerId) return false;

    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;

    if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < minimumDistance) return false;

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      requestDirection(deltaX > 0 ? DIRECTIONS.right : DIRECTIONS.left);
    } else {
      requestDirection(deltaY > 0 ? DIRECTIONS.down : DIRECTIONS.up);
    }

    swipeStartRef.current = null;
    return true;
  };

  const handleSwipeMove = (event) => {
    requestSwipe(event);
  };

  const handleSwipeEnd = (event) => {
    requestSwipe(event, 12);
    swipeStartRef.current = null;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
  };

  const handleTouchDirection = (event, direction) => {
    event.preventDefault();
    event.stopPropagation();
    requestDirection(direction);
    gameRef.current?.focus({ preventScroll: true });
  };

  const handleDirectionClick = (event, direction) => {
    if (event.detail === 0) handleTouchDirection(event, direction);
  };

  const statusCopy = {
    ready: 'Let’s play',
    paused: 'Paused',
    gameover: 'Game over',
  };

  return (
    <div
      ref={gameRef}
      className={styles.game}
      role="application"
      aria-label="Snake game"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={() => gameRef.current?.focus({ preventScroll: true })}
    >
      <header className={styles.header}>
        <div className={styles.titleLockup}>
          <span>Snake Arcade</span>
          <h2>Snake</h2>
        </div>
        <div className={styles.headerActions}>
          <div className={styles.scoreboard} aria-live="polite">
            <span>Score <strong>{score}</strong></span>
            <span>Best <strong>{highScore}</strong></span>
          </div>
          <button
            type="button"
            className={styles.pauseButton}
            aria-label="Pause or resume"
            onClick={togglePlaying}
          >
            {status === 'playing' ? 'Ⅱ' : '▶'}
          </button>
        </div>
      </header>

      <div className={styles.boardArea}>
        <div
          className={styles.canvasWrap}
          onPointerDown={handleSwipeStart}
          onPointerMove={handleSwipeMove}
          onPointerUp={handleSwipeEnd}
          onPointerCancel={(event) => {
            swipeStartRef.current = null;
            event.currentTarget.releasePointerCapture?.(event.pointerId);
          }}
        >
          <canvas
            ref={canvasRef}
            width={BOARD_SIZE}
            height={BOARD_SIZE}
            className={styles.canvas}
            aria-label="Snake game board"
          />

          {status !== 'playing' && (
            <div className={styles.gameOverlay}>
              <div className={styles.overlayCard}>
                {status === 'gameover' && (
                  <span className={styles.resultScore}>{score}</span>
                )}
                <p className={styles.statusTitle}>{statusCopy[status]}</p>
                {status === 'gameover' && (
                  <p className={styles.statusDetail}>
                    {score >= highScore && score > 0 ? 'A new personal best.' : 'One more run?'}
                  </p>
                )}
                <button type="button" onClick={() => resetGame(true)}>
                  {status === 'gameover'
                    ? 'Play again'
                    : status === 'paused'
                      ? 'Keep going'
                      : 'Start game'}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className={styles.touchControls} role="group" aria-label="Snake controls">
          {[
            ['left', DIRECTIONS.left],
            ['up', DIRECTIONS.up],
            ['down', DIRECTIONS.down],
            ['right', DIRECTIONS.right],
          ].map(([name, direction]) => (
            <button
              key={name}
              type="button"
              className={`${styles.touchControl} ${styles[`touchControl${name[0].toUpperCase()}${name.slice(1)}`]}`}
              aria-label={`Move ${name}`}
              onPointerDown={(event) => handleTouchDirection(event, direction)}
              onClick={(event) => handleDirectionClick(event, direction)}
            >
              <span className={styles.controlChevron} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
