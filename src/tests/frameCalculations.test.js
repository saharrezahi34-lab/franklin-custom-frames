import {describe,it,expect} from 'vitest';
import {calculateFrameSize,formatInches} from '../calculations/frameCalculations.js';
describe('frame size calculator',()=>{
 it('matches single mat case',()=>{const r=calculateFrameSize({photoWidth:16,photoHeight:20,matWidth:2.5,mat:'single',frameWidth:1.25});expect(r.glassWidth).toBe(21);expect(r.glassHeight).toBe(25);expect(r.outsideWidth).toBe(23.5);expect(r.outsideHeight).toBe(27.5);expect(r.woodLength).toBe(102);});
 it('matches no mat case',()=>{const r=calculateFrameSize({photoWidth:8,photoHeight:10,mat:'none',frameWidth:.75});expect(r.glassWidth).toBe(8);expect(r.glassHeight).toBe(10);expect(r.outsideWidth).toBe(9.5);expect(r.outsideHeight).toBe(11.5);expect(r.woodLength).toBe(42);});
 it('matches double mat case',()=>{const r=calculateFrameSize({photoWidth:16,photoHeight:20,matWidth:2.5,mat:'double',frameWidth:1.25});expect(r.glassWidth).toBe(21.5);expect(r.glassHeight).toBe(25.5);expect(r.outsideWidth).toBe(24);expect(r.outsideHeight).toBe(28);expect(r.woodLength).toBe(104);});
 it('formats halves',()=>expect(formatInches(23.5)).toBe('23 1/2 in'));
 it('formats quarters',()=>expect(formatInches(8.25)).toBe('8 1/4 in'));
 it('formats three quarters',()=>expect(formatInches(9.75)).toBe('9 3/4 in'));
 it('formats eighths',()=>expect(formatInches(10.125)).toBe('10 1/8 in'));
 it('rejects too-small pictures',()=>expect(()=>calculateFrameSize({photoWidth:3,photoHeight:10})).toThrow());
});

describe('measurement validation',()=>{
 it('rejects dimensions that are not quarter-inch increments',()=>expect(()=>calculateFrameSize({photoWidth:8.1,photoHeight:10})).toThrow());
 it('rejects unknown mat options',()=>expect(()=>calculateFrameSize({photoWidth:8,photoHeight:10,mat:'triple'})).toThrow());
 it('rejects zero frame width',()=>expect(()=>calculateFrameSize({photoWidth:8,photoHeight:10,frameWidth:0})).toThrow());
 it('rejects negative formatted measurements',()=>expect(()=>formatInches(-1)).toThrow());
});
