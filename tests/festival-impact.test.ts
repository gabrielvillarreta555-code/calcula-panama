import { describe,it,expect } from 'vitest';
import { festivalImpact } from '../src/lib/festival-impact';
describe('Festival: escenario sin doble conteo',()=>{
 const example={visitors:1000,spend:40,localShare:60,merchants:100,cost:100,investment:5000};
 it('separa gasto, ventas locales e inversión organizativa',()=>{
  expect(festivalImpact(example)).toEqual({total:40000,local:24000,perMerchant:240,operatingBalance:140,investment:5000});
  expect(festivalImpact({...example,investment:20000}).local).toBe(24000);
 });
 it('valida límites y comerciantes enteros',()=>{
  expect(()=>festivalImpact({...example,merchants:0})).toThrow();
  expect(()=>festivalImpact({...example,localShare:101})).toThrow();
  expect(()=>festivalImpact({...example,visitors:1.5})).toThrow();
 });
});
