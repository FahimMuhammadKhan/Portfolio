import { useLayoutEffect, useRef } from 'react';

import { observeParticles } from './observeParticles.js';
import { createParticle } from './particleCanvas.js';

const dotSpacing = 6;

function samplePortrait(image, width, height) {
  const sample = document.createElement('canvas');
  const columns = Math.ceil(width / dotSpacing);
  const rows = Math.ceil(height / dotSpacing);
  sample.width = columns;
  sample.height = rows;
  const context = sample.getContext('2d', { willReadFrequently: true });
  if (!context) return [];

  // Match the image's object-cover crop so the dots align with the photo.
  const [positionX, positionY] = getComputedStyle(image).objectPosition.split(' ').map(parseFloat);
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const imageWidth = image.naturalWidth * scale;
  const imageHeight = image.naturalHeight * scale;
  context.scale(columns / width, rows / height);
  context.drawImage(image, (width - imageWidth) * positionX / 100, (height - imageHeight) * positionY / 100, imageWidth, imageHeight);

  let pixels;
  try {
    pixels = context.getImageData(0, 0, columns, rows).data;
  } catch {
    return [];
  }

  // Batch nearby colors into one canvas path per color.
  const layers = new Map();
  let previousRow = [];
  for (let row = 0; row < rows; row++) {
    const points = [];
    for (let column = 0; column < columns; column++) {
      const index = (row * columns + column) * 4;
      if (pixels[index + 3] < 115) continue;

      const red = Math.round(pixels[index] / 17) * 17;
      const green = Math.round(pixels[index + 1] / 17) * 17;
      const blue = Math.round(pixels[index + 2] / 17) * 17;
      const color = `rgb(${red}, ${green}, ${blue})`;
      if (!layers.has(color)) {
        layers.set(color, { points: [], color, spacing: dotSpacing, radius: dotSpacing * .4 });
      }

      const x = (column + .5) * width / columns;
      const y = (row + .5) * height / rows;
      const point = createParticle(x, y, [points[column - 1], previousRow[column]]);
      layers.get(color).points.push(point);
      points[column] = point;
    }
    previousRow = points;
  }
  return [...layers.values()];
}

export function ParticlePortrait({ portrait, motionEnabled }) {
  const frameRef = useRef(null);
  const imageRef = useRef(null);
  const canvasRef = useRef(null);

  useLayoutEffect(() => {
    if (!motionEnabled) return;

    const image = imageRef.current;
    let stop;
    function start() {
      if (!image.naturalWidth) return;
      stop = observeParticles(frameRef.current, canvasRef.current, (width, height) => samplePortrait(image, width, height));
    }

    if (image.complete) start();
    else image.addEventListener('load', start, { once: true });

    return () => {
      image.removeEventListener('load', start);
      stop?.();
    };
  }, [motionEnabled, portrait.path]);

  return (
    <figure className="hero-portrait">
      <div
        ref={frameRef}
        className="portrait-frame"
        data-cutout={portrait.mask ? true : undefined}
        style={portrait.mask ? { maskImage: `url("${portrait.mask}")` } : undefined}
      >
        <canvas ref={canvasRef} className="portrait-dots" aria-hidden="true" />
        <img
          ref={imageRef}
          className="portrait-photo"
          src={portrait.path}
          alt={portrait.alt}
          width="850"
          height="1062"
          fetchPriority="high"
        />
      </div>
      {portrait.caption && <figcaption className="sr-only">{portrait.caption}</figcaption>}
    </figure>
  );
}
