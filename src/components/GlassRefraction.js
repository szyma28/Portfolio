'use client';

import React, { useMemo } from 'react';

const mapCache = new Map();

function generateDisplacementMap(width, height, borderRadius, settings) {
  if (typeof window === 'undefined') return '';
  const refractWidth = settings.refractWidth ?? 35;
  const curvature = settings.curvature ?? 1.1;
  const feather = settings.feather ?? 24;
  const PAD = 20;
  const BOOST = 0.8;

  const mw = Math.round(width + 2 * PAD);
  const mh = Math.round(height + 2 * PAD);
  const resolution = width * height > 300_000 ? 0.5 : 1;
  const mapWidth = Math.max(1, Math.round(mw * resolution));
  const mapHeight = Math.max(1, Math.round(mh * resolution));
  const scaledWidth = width * resolution;
  const scaledHeight = height * resolution;
  const scaledRadius = borderRadius * resolution;
  const scaledRefractWidth = refractWidth * resolution;
  const scaledFeather = feather * resolution;

  const key = `${mw}:${mh}:${width}:${borderRadius}:${refractWidth}:${curvature}:${feather}:${resolution}`;
  if (mapCache.has(key)) return mapCache.get(key);

  const canvas = document.createElement('canvas');
  canvas.width = mapWidth;
  canvas.height = mapHeight;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(mapWidth, mapHeight);
  const px = img.data;

  const hx = scaledWidth / 2;
  const hy = scaledHeight / 2;

  const sdf = (x, y) => {
    const qx = Math.abs(x - mapWidth / 2) - (hx - scaledRadius);
    const qy = Math.abs(y - mapHeight / 2) - (hy - scaledRadius);
    const ox = Math.max(qx, 0);
    const oy = Math.max(qy, 0);
    return Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - scaledRadius;
  };

  const clamp255 = v => (v < 0 ? 0 : v > 255 ? 255 : v);

  for (let y = 0; y < mapHeight; y++) {
    for (let x = 0; x < mapWidth; x++) {
      const cx = x + 0.5;
      const cy = y + 0.5;
      const s = sdf(cx, cy);
      const gx = sdf(cx + 1, cy) - sdf(cx - 1, cy);
      const gy = sdf(cx, cy + 1) - sdf(cx, cy - 1);
      const len = Math.hypot(gx, gy) || 1;
      const nx = gx / len;
      const ny = gy / len;
      const span = s < 0 ? scaledRefractWidth + scaledFeather : scaledRefractWidth;
      let amt = Math.max(0, 1 - Math.abs(s) / span);
      amt = amt * amt * amt * (amt * (amt * 6 - 15) + 10);
      amt = Math.pow(amt, curvature);
      
      const i = (y * mapWidth + x) * 4;
      px[i]     = clamp255(Math.round(127.5 - nx * amt * 127 * BOOST));
      px[i + 1] = clamp255(Math.round(127.5 - ny * amt * 127 * BOOST));
      px[i + 2] = 128;
      px[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL('image/png');
  
  if (mapCache.size > 200) {
    mapCache.delete(mapCache.keys().next().value);
  }
  mapCache.set(key, url);
  return url;
}

export default function GlassRefraction({ filterId, width, height, borderRadius = 16, settings }) {
  const PAD = 20;
  const mw = Math.round(width + 2 * PAD);
  const mh = Math.round(height + 2 * PAD);

  const mapUrl = useMemo(() => {
    if (width <= 0 || height <= 0) return '';
    return generateDisplacementMap(width, height, borderRadius, settings);
  }, [width, height, borderRadius, settings]);

  const scale = settings.scale ?? 12;
  const chroma = settings.chroma ?? 0.08;
  const enableRefraction = settings.enableRefraction !== false;

  return (
    <svg className="absolute w-0 h-0 pointer-events-none" style={{ visibility: 'hidden', position: 'absolute' }}>
      <defs>
        <filter id={filterId} x="0" y="0" width="100%" height="100%" filterUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
          {mapUrl && <feImage href={mapUrl} x="0" y="0" width={mw} height={mh} preserveAspectRatio="none" result="map" />}
          {enableRefraction && scale > 0 ? (
            chroma > 0 ? (
              <>
                <feDisplacementMap in="SourceGraphic" in2="map" scale={scale * (1 + chroma)} xChannelSelector="R" yChannelSelector="G" result="dR" />
                <feDisplacementMap in="SourceGraphic" in2="map" scale={scale * (1 - chroma)} xChannelSelector="R" yChannelSelector="G" result="dGB" />
                <feColorMatrix in="dR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cR" />
                <feColorMatrix in="dGB" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="cGB" />
                <feComposite in="cR" in2="cGB" operator="arithmetic" k2="1" k3="1" result="disp" />
              </>
            ) : (
              <feDisplacementMap in="SourceGraphic" in2="map" scale={scale} xChannelSelector="R" yChannelSelector="G" result="disp" />
            )
          ) : (
            <feOffset in="SourceGraphic" result="disp" />
          )}
        </filter>
      </defs>
    </svg>
  );
}
