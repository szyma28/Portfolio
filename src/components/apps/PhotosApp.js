'use client';

import Image from 'next/image';
import styles from './PhotosApp.module.css';

const PHOTO_ROWS = [
  [{ src: '/assets/photos/photo-10.webp', width: 1800, height: 756 }],
  [
    { src: '/assets/photos/photo-07.webp', width: 1350, height: 1800 },
    { src: '/assets/photos/eryk-mirror.webp', width: 1350, height: 1800 },
  ],
  [{ src: '/assets/photos/photo-15.webp', width: 1800, height: 1350 }],
  [
    { src: '/assets/photos/photo-02.webp', width: 1799, height: 1800 },
    { src: '/assets/photos/photo-14.webp', width: 1350, height: 1800 },
  ],
  [{ src: '/assets/photos/photo-18.webp', width: 1800, height: 943 }],
  [
    { src: '/assets/photos/photo-11.webp', width: 1600, height: 1800 },
    { src: '/assets/photos/photo-17.webp', width: 1199, height: 1800 },
  ],
  [{ src: '/assets/photos/photo-06.webp', width: 1800, height: 1350 }],
  [
    { src: '/assets/photos/photo-09.webp', width: 1350, height: 1800 },
    { src: '/assets/photos/photo-05.webp', width: 1441, height: 1800 },
  ],
  [{ src: '/assets/photos/photo-12.webp', width: 1800, height: 1350 }],
  [
    { src: '/assets/photos/photo-04.webp', width: 1800, height: 1350 },
    { src: '/assets/photos/photo-03.webp', width: 1800, height: 1350 },
  ],
  [{ src: '/assets/photos/photo-20.webp', width: 1800, height: 1350 }],
  [
    { src: '/assets/photos/photo-01.webp', width: 1800, height: 1350 },
    { src: '/assets/photos/photo-21.webp', width: 1800, height: 1350 },
  ],
  [{ src: '/assets/photos/photo-16.webp', width: 1800, height: 1350 }],
  [
    { src: '/assets/photos/photo-19.webp', width: 1800, height: 1350 },
    { src: '/assets/photos/photo-08.webp', width: 1800, height: 1350 },
  ],
];

export default function PhotosApp() {
  return (
    <div className={styles.app} role="region" aria-label="Personal photo gallery">
      <div className={styles.stream}>
        <p className={styles.introduction}>
          {"Some stills from my life - of me, most probably of my lovely girlfriend, places I've ate good food at, places I've traveled to, maybe some things I found funny, maybe just some things I've wanted to take a picture of."}
        </p>

        {PHOTO_ROWS.map((row, rowIndex) => (
          <div
            key={row.map(({ src }) => src).join('-')}
            className={styles.row}
            data-columns={row.length}
          >
            {row.map(({ src, width, height }, photoIndex) => (
              <div key={src} className={styles.photoFrame}>
                <Image
                  src={src}
                  alt=""
                  width={width}
                  height={height}
                  sizes={row.length === 1
                    ? '(max-width: 760px) 100vw, 780px'
                    : '(max-width: 760px) 50vw, 390px'}
                  loading={rowIndex === 0 && photoIndex === 0 ? 'eager' : 'lazy'}
                  className={styles.photo}
                  draggable={false}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
