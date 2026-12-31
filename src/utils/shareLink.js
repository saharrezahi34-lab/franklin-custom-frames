import { FRAMES, MATS, WALLS } from '../data/frames.js';

const DEFAULTS = {
  width: 16,
  height: 20,
  frame: 'walnut',
  mat: 'single',
  matWidth: 2.5,
  matColor: '#F3EEE4',
  wall: '#D9D1C5'
};

function validQuarterSize(value, min, max) {
  return Number.isFinite(value) && value >= min && value <= max && Math.abs(value * 4 - Math.round(value * 4)) < 1e-8;
}

export function parseShareParams(search = '') {
  const params = new URLSearchParams(search);
  const [rawWidth, rawHeight] = (params.get('size') || '16x20').split('x').map(Number);
  const rawMatWidth = Number(params.get('matwidth'));
  const rawFrame = params.get('frame');
  const rawMat = params.get('mat');
  const rawMatColor = params.get('matcolor');
  const rawWall = params.get('wall');

  return {
    width: validQuarterSize(rawWidth, 4, 40) ? rawWidth : DEFAULTS.width,
    height: validQuarterSize(rawHeight, 4, 40) ? rawHeight : DEFAULTS.height,
    frame: FRAMES.some(frame => frame.id === rawFrame) ? rawFrame : DEFAULTS.frame,
    mat: ['none', 'single', 'double'].includes(rawMat) ? rawMat : DEFAULTS.mat,
    matWidth: validQuarterSize(rawMatWidth, 1, 4) ? rawMatWidth : DEFAULTS.matWidth,
    matColor: MATS.some((value, index) => index % 2 === 1 && value === rawMatColor) ? rawMatColor : DEFAULTS.matColor,
    wall: WALLS.some(item => item.color === rawWall) ? rawWall : DEFAULTS.wall
  };
}
