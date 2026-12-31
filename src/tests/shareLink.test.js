import {describe,it,expect} from 'vitest';
import {parseShareParams} from '../utils/shareLink.js';

describe('share link parsing',()=>{
 it('accepts valid design parameters',()=>expect(parseShareParams('?size=16x20&frame=walnut&mat=single&matwidth=2.5&matcolor=%23FAF8F2&wall=%23AEB8B2')).toEqual({width:16,height:20,frame:'walnut',mat:'single',matWidth:2.5,matColor:'#FAF8F2',wall:'#AEB8B2'}));
 it('falls back safely for malformed parameters',()=>expect(parseShareParams('?size=999x0&frame=abc&matwidth=hello')).toEqual({width:16,height:20,frame:'walnut',mat:'single',matWidth:2.5,matColor:'#F3EEE4',wall:'#D9D1C5'}));
 it('uses defaults for an empty query',()=>expect(parseShareParams('')).toEqual({width:16,height:20,frame:'walnut',mat:'single',matWidth:2.5,matColor:'#F3EEE4',wall:'#D9D1C5'}));
 it('rejects sizes that are not quarter-inch increments',()=>expect(parseShareParams('?size=8.1x10').width).toBe(16));
 it('rejects unknown mat and wall colors',()=>expect(parseShareParams('?size=8x10&matcolor=red&wall=blue')).toMatchObject({matColor:'#F3EEE4',wall:'#D9D1C5'}));
});
