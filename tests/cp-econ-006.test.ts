import {describe,it,expect} from 'vitest';
import provinces from '../src/data/provincial-pib-2025.json';
import {agroScenario} from '../src/lib/agro-scenario';
describe('CP-ECON-006 cifras y modelos',()=>{
 it('conserva diez provincias sin fabricar PIB comarcal',()=>{
  expect(provinces).toHaveLength(10);
  expect(provinces.find(x=>x.name==='Coclé')).toMatchObject({real:2389.7,nominal:2577.7,real2024:2431.1,growth:-1.7,perCapita:8994.5});
  expect(provinces.find(x=>x.name==='Panamá')).toMatchObject({real:54105.7,nominal:57691.2,perCapita:35037.6});
  expect(provinces.map(x=>x.name)).not.toContain('Ngäbe Buglé');
 });
 it('calcula el escenario MIDA y su sensibilidad sin declarar ganancia observada',()=>{
  expect(agroScenario(1,2454.66,105,27)).toEqual({revenue:2835,expenses:2454.66,balance:380.34});
  expect(agroScenario(1,2454.66,90,27).balance).toBe(-24.66);
  expect(()=>agroScenario(-1,2454.66,105,27)).toThrow();
  expect(()=>agroScenario(1,2454.66,105,Number.NaN)).toThrow();
 });
});
