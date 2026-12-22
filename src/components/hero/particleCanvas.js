const hoverRadius = 68;
const hoverDistance = 16;

export function createParticle(x, y, neighbors) {
  return {
    x, y,
    offsetX: 0,
    offsetY: 0,
    velocityX: 0,
    velocityY: 0,
    neighbors: neighbors.filter(Boolean),
  };
}

export function getParticles(title, width, height) {
  const mask = document.createElement('canvas');
  mask.width = width;
  mask.height = height;

  const context = mask.getContext('2d', { willReadFrequently: true });
  if (!context) return [];

  const titleBounds = title.getBoundingClientRect();
  const lines = [...title.querySelectorAll('.hero-name-line')];
  return lines.map((line) => {
    const style = getComputedStyle(line);
    const bounds = line.getBoundingClientRect();
    const top = Math.floor(bounds.top - titleBounds.top);
    const bottom = Math.min(height, Math.ceil(bounds.bottom - titleBounds.top));
    const fontSize = Number.parseFloat(style.fontSize);
    const spacing = Math.max(1.9, fontSize / 26);

    context.clearRect(0, 0, width, height);
    context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    if ('letterSpacing' in context) context.letterSpacing = style.letterSpacing;
    const text = (line.querySelector("text") ?? line).textContent.trim();
    const metrics = context.measureText(text);
    const baseline = top + fontSize * .66;
    const x = style.textAlign === 'center' ? (width - metrics.width) / 2 : 0;
    context.fillText(text, x, baseline);

    const { data } = context.getImageData(0, 0, width, height);
    const points = [];
    let previousRow = [];
    for (let y = top + spacing / 2; y < bottom; y += spacing) {
      const row = [];
      for (let column = 0, x = spacing / 2; x < width; column++, x += spacing) {
        const alpha = data[(Math.floor(y) * width + Math.floor(x)) * 4 + 3];
        if (alpha < 115) continue;
        const point = createParticle(x, y, [row[column - 1], previousRow[column]]);
        row[column] = point;
        points.push(point);
      }
      previousRow = row;
    }
    return { points, spacing, radius: spacing * 0.36, color: style.color };
  });
}

function moveParticle(point, pointer, step, damping) {
  let targetX = 0;
  let targetY = 0;
  if (pointer) {
    const x = point.x - pointer.x;
    const y = point.y - pointer.y;
    const distance = Math.hypot(x, y);
    if (distance < hoverRadius) {
      const push = hoverDistance * (1 - distance / hoverRadius) ** 1.4;
      targetX = distance > 0.01 ? (x / distance) * push : push;
      targetY = distance > 0.01 ? (y / distance) * push : 0;
    }
  }

  point.velocityX = (point.velocityX + (targetX - point.offsetX) * 0.16 * step) * damping;
  point.velocityY = (point.velocityY + (targetY - point.offsetY) * 0.16 * step) * damping;
  point.offsetX += point.velocityX * step;
  point.offsetY += point.velocityY * step;
  if (Math.abs(point.offsetX - targetX) + Math.abs(point.velocityX) < 0.06 &&
      Math.abs(point.offsetY - targetY) + Math.abs(point.velocityY) < 0.06) {
    point.offsetX = targetX;
    point.offsetY = targetY;
    point.velocityX = 0;
    point.velocityY = 0;
    return false;
  }
  return true;
}

export function paint(context, layers, width, height, padding, pointer, step) {
  context.clearRect(-padding, -padding, width + 2 * padding, height + 2 * padding);
  const damping = 0.68 ** step;
  let moving = false;

  for (const { points, spacing, radius, color } of layers) {
    context.globalAlpha = 1;
    context.beginPath();
    for (const point of points) {
      if (moveParticle(point, pointer, step, damping)) moving = true;
      const x = point.x + point.offsetX;
      const y = point.y + point.offsetY;
      context.moveTo(x + radius, y);
      context.arc(x, y, radius, 0, Math.PI * 2);
    }
    context.fillStyle = color;
    context.fill();

    context.beginPath();
    for (const point of points) {
      if (Math.abs(point.offsetX) + Math.abs(point.offsetY) < 1) continue;
      const x = point.x + point.offsetX;
      const y = point.y + point.offsetY;
      for (const neighbor of point.neighbors) {
        const nextX = neighbor.x + neighbor.offsetX;
        const nextY = neighbor.y + neighbor.offsetY;
        if (Math.hypot(nextX - x, nextY - y) > spacing * 2.3) continue;
        context.moveTo(x, y);
        context.lineTo(nextX, nextY);
      }
    }
    context.globalAlpha = 0.26;
    context.strokeStyle = color;
    context.lineWidth = 0.65;
    context.stroke();
  }
  context.globalAlpha = 1;
  return moving;
}
