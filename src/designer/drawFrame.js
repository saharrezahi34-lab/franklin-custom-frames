import { calculateFrameSize } from '../calculations/frameCalculations.js';

function finite(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function drawSample(ctx, x, y, width, height, sample) {
  const palettes = {
    one: { sky: '#B9C4B8', land: '#6F887A', accent: '#D9B66F' },
    two: { sky: '#D8B9A8', land: '#76564F', accent: '#E6C58B' },
    three: { sky: '#C7C6B3', land: '#59666B', accent: '#EEE4D1' }
  };
  const colors = palettes[sample] || palettes.one;
  ctx.fillStyle = colors.sky;
  ctx.fillRect(x, y, width, height);
  ctx.fillStyle = colors.land;
  ctx.beginPath();
  if (sample === 'two') {
    ctx.moveTo(x, y + height * 0.8);
    ctx.bezierCurveTo(x + width * 0.2, y + height * 0.35, x + width * 0.55, y + height * 0.9, x + width, y + height * 0.42);
    ctx.lineTo(x + width, y + height);
    ctx.lineTo(x, y + height);
  } else if (sample === 'three') {
    ctx.moveTo(x, y + height);
    ctx.lineTo(x + width * 0.15, y + height * 0.25);
    ctx.lineTo(x + width * 0.42, y + height * 0.68);
    ctx.lineTo(x + width * 0.65, y + height * 0.18);
    ctx.lineTo(x + width, y + height * 0.75);
    ctx.lineTo(x + width, y + height);
  } else {
    ctx.moveTo(x, y + height);
    ctx.lineTo(x + width * 0.32, y + height * 0.36);
    ctx.lineTo(x + width * 0.52, y + height * 0.62);
    ctx.lineTo(x + width * 0.72, y + height * 0.28);
    ctx.lineTo(x + width, y + height * 0.72);
    ctx.lineTo(x + width, y + height);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = colors.accent;
  ctx.beginPath();
  ctx.arc(x + width * (sample === 'two' ? 0.25 : 0.73), y + height * (sample === 'three' ? 0.22 : 0.23), Math.max(1, Math.min(width, height) * 0.07), 0, Math.PI * 2);
  ctx.fill();
}

function polygon(ctx, x, y, width, height, cut) {
  ctx.beginPath();
  ctx.moveTo(x + cut, y);
  ctx.lineTo(x + width - cut, y);
  ctx.lineTo(x + width, y + cut);
  ctx.lineTo(x + width, y + height - cut);
  ctx.lineTo(x + width - cut, y + height);
  ctx.lineTo(x + cut, y + height);
  ctx.lineTo(x, y + height - cut);
  ctx.lineTo(x, y + cut);
  ctx.closePath();
}

export function drawFrame(canvas, state = {}) {
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.max(1, finite(globalThis.devicePixelRatio, 1));
  const width = Math.max(1, finite(canvas.clientWidth, 700));
  const height = Math.max(1, finite(canvas.clientHeight, 520));
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = state.wall || '#D9D1C5';
  ctx.fillRect(0, 0, width, height);

  let dimensions;
  try {
    dimensions = calculateFrameSize({
      photoWidth: state.width ?? 16,
      photoHeight: state.height ?? 20,
      matWidth: state.matWidth ?? 2.5,
      mat: state.mat || 'none',
      frameWidth: state.frameWidth ?? 1.25
    });
  } catch {
    return;
  }

  const maxWidth = width * 0.68;
  const maxHeight = height * 0.72;
  const scale = Math.min(maxWidth / dimensions.outsideWidth, maxHeight / dimensions.outsideHeight);
  if (!Number.isFinite(scale) || scale <= 0) return;

  const frameWidth = dimensions.outsideWidth * scale;
  const frameHeight = dimensions.outsideHeight * scale;
  const x = (width - frameWidth) / 2;
  const y = (height - frameHeight) / 2;
  const bevel = Math.max(1, state.frameWidth * scale);
  const corner = Math.min(bevel * 0.42, frameWidth * 0.035, frameHeight * 0.035);

  ctx.save();
  ctx.shadowColor = 'rgba(25,18,12,.32)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 13;
  polygon(ctx, x, y, frameWidth, frameHeight, corner);
  ctx.fillStyle = state.frameColor || state.frame || '#6B4226';
  ctx.fill();
  ctx.restore();

  // A true even-odd ring keeps the inner opening transparent and the 45° corners crisp.
  ctx.save();
  polygon(ctx, x, y, frameWidth, frameHeight, corner);
  const innerCorner = Math.min(corner * 0.55, bevel * 0.3);
  polygon(ctx, x + bevel, y + bevel, frameWidth - bevel * 2, frameHeight - bevel * 2, innerCorner);
  ctx.fillStyle = state.frameColor || '#6B4226';
  ctx.fill('evenodd');
  ctx.strokeStyle = state.frameEdge || '#A77A50';
  ctx.lineWidth = 1;
  polygon(ctx, x, y, frameWidth, frameHeight, corner);
  ctx.stroke();
  ctx.restore();

  const matScale = state.mat === 'none' ? 0 : Math.max(0, finite(state.matWidth, 2.5)) * scale;
  const doubleReveal = state.mat === 'double' ? 0.25 * scale : 0;
  const openingX = x + bevel + matScale + doubleReveal;
  const openingY = y + bevel + matScale + doubleReveal;
  const openingWidth = frameWidth - (bevel + matScale + doubleReveal) * 2;
  const openingHeight = frameHeight - (bevel + matScale + doubleReveal) * 2;
  const matX = x + bevel;
  const matY = y + bevel;
  const matOuterWidth = frameWidth - bevel * 2;
  const matOuterHeight = frameHeight - bevel * 2;

  // Keep the mat and artwork inside the frame's matching 45° inner opening.
  ctx.save();
  polygon(ctx, x + bevel, y + bevel, frameWidth - bevel * 2, frameHeight - bevel * 2, innerCorner);
  ctx.clip();

  if (matScale > 0) {
    ctx.fillStyle = state.matColor || '#F3EEE4';
    ctx.fillRect(matX, matY, matOuterWidth, matOuterHeight);
    if (doubleReveal > 0) {
      ctx.fillStyle = state.mat2 || '#B8892B';
      ctx.fillRect(matX + matScale, matY + matScale, matOuterWidth - matScale * 2, matOuterHeight - matScale * 2);
    }
  }

  if (openingWidth <= 0 || openingHeight <= 0) {
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(openingX, openingY, openingWidth, openingHeight);
  ctx.clip();

  if (state.image && state.image.complete && state.image.naturalWidth > 0 && state.image.naturalHeight > 0) {
    const img = state.image;
    const imageScale = Math.max(openingWidth / img.naturalWidth, openingHeight / img.naturalHeight);
    const sourceWidth = Math.min(img.naturalWidth, openingWidth / imageScale);
    const sourceHeight = Math.min(img.naturalHeight, openingHeight / imageScale);
    const maxSourceX = Math.max(0, img.naturalWidth - sourceWidth);
    const maxSourceY = Math.max(0, img.naturalHeight - sourceHeight);
    const sourceX = Math.max(0, Math.min(maxSourceX, (img.naturalWidth - sourceWidth) / 2 + finite(state.offsetX)));
    const sourceY = Math.max(0, Math.min(maxSourceY, (img.naturalHeight - sourceHeight) / 2 + finite(state.offsetY)));
    ctx.drawImage(img, sourceX, sourceY, sourceWidth, sourceHeight, openingX, openingY, openingWidth, openingHeight);
  } else {
    drawSample(ctx, openingX, openingY, openingWidth, openingHeight, state.sample || 'one');
  }
  ctx.restore();
  ctx.restore();
}
