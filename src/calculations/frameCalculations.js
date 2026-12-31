const MIN_PICTURE_SIZE = 4;
const MAX_PICTURE_SIZE = 40;
const MIN_MAT_WIDTH = 1;
const MAX_MAT_WIDTH = 4;
const EPSILON = 1e-8;

function asFiniteNumber(value, label) {
  if (value === '' || value === null || value === undefined || !Number.isFinite(Number(value))) {
    throw new Error(`${label} must be a valid number.`);
  }
  return Number(value);
}

function isQuarterInch(value) {
  return Math.abs(value * 4 - Math.round(value * 4)) < EPSILON;
}

export function calculateFrameSize({
  photoWidth,
  photoHeight,
  matWidth = 0,
  mat = 'none',
  frameWidth = 1.25
} = {}) {
  photoWidth = asFiniteNumber(photoWidth, 'Picture width');
  photoHeight = asFiniteNumber(photoHeight, 'Picture height');
  matWidth = asFiniteNumber(matWidth, 'Mat width');
  frameWidth = asFiniteNumber(frameWidth, 'Frame width');

  if (photoWidth < MIN_PICTURE_SIZE || photoWidth > MAX_PICTURE_SIZE ||
      photoHeight < MIN_PICTURE_SIZE || photoHeight > MAX_PICTURE_SIZE) {
    throw new Error('Picture dimensions must be between 4 and 40 inches.');
  }
  if (!isQuarterInch(photoWidth) || !isQuarterInch(photoHeight)) {
    throw new Error('Picture dimensions must use 1/4-inch increments.');
  }
  if (!['none', 'single', 'double'].includes(mat)) {
    throw new Error('Choose a valid mat option.');
  }
  if (matWidth < 0 || (mat !== 'none' && (matWidth < MIN_MAT_WIDTH || matWidth > MAX_MAT_WIDTH))) {
    throw new Error('Mat width must be between 1 and 4 inches.');
  }
  if (mat !== 'none' && !isQuarterInch(matWidth)) {
    throw new Error('Mat width must use 1/4-inch increments.');
  }
  if (frameWidth <= 0 || frameWidth > 4) {
    throw new Error('Frame width must be greater than 0 and no more than 4 inches.');
  }

  // A double mat adds a 1/4-inch secondary reveal on every side.
  const matEachSide = mat === 'none' ? 0 : matWidth + (mat === 'double' ? 0.25 : 0);
  const glassWidth = photoWidth + matEachSide * 2;
  const glassHeight = photoHeight + matEachSide * 2;
  const outsideWidth = glassWidth + frameWidth * 2;
  const outsideHeight = glassHeight + frameWidth * 2;

  return {
    glassWidth,
    glassHeight,
    outsideWidth,
    outsideHeight,
    woodLength: 2 * (outsideWidth + outsideHeight)
  };
}

export function formatInches(value) {
  const number = asFiniteNumber(value, 'Measurement');
  if (number < 0) throw new Error('Measurement cannot be negative.');

  const eighths = Math.round((number + EPSILON) * 8);
  const whole = Math.floor(eighths / 8);
  const remainder = eighths % 8;
  if (!remainder) return `${whole} in`;

  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const divisor = gcd(remainder, 8);
  const fraction = `${remainder / divisor}/${8 / divisor}`;
  return `${whole ? `${whole} ` : ''}${fraction} in`;
}
