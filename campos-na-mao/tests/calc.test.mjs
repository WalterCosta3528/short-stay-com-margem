import test from 'node:test';
import assert from 'node:assert/strict';
import { calcular, vagasPorUH } from '../src/calc.js';
import { ZONAS } from '../src/zonas.js';

test('tabela tem as 22 zonas da Tabela 08', () => { assert.equal(ZONAS.length, 22); assert.equal(new Set(ZONAS.map((z) => z.id)).size, 22); });
test('ZR-2: lote 600 m² - valores da Tabela 08', () => {
  const r = calcular({ zona: 'ZR-2', lote: 600, testada: 15, via: 'principal' });
  assert.equal(r.areaProjecaoMax, 240); // 0,4
  assert.equal(r.areaComputavelBasica, 480); // 0,8
  assert.equal(r.coberturaMinima, 300); // 50%
  assert.deepEqual([r.recuos.frontal, r.recuos.fundo, r.recuos.lateralTerreo, r.recuos.lateralSuperior], [5, 4, 2, 4]);
  assert.equal(r.minimos.pav, 2); assert.equal(r.alertas.length, 0);
});
test('via secundária usa a segunda coluna (ZR-3)', () => {
  const r = calcular({ zona: 'ZR-3', lote: 1000, via: 'secundaria' });
  assert.deepEqual([r.recuos.frontal, r.recuos.fundo], [5, 7]);
});
test('ZC-3 com 0,45 e 1,35; cobertura vegetal sem exigência', () => {
  const r = calcular({ zona: 'ZC-3', lote: 1000 });
  assert.equal(r.areaProjecaoMax, 450); assert.equal(r.areaComputavelBasica, 1350); assert.equal(r.coberturaMinima, null); assert.ok(r.cobertura.semExigencia);
});
test('outorga: solo criado pela fórmula do Art. 34 e contrapartida', () => {
  const r = calcular({ zona: 'ZR-2', lote: 600, mult: 1.5, valorVenal: 1000, regra: 'vigente' });
  assert.equal(r.outorga.soloCriado, 300); // (1,5-1) x 600
  assert.equal(r.outorga.areaComputavelTotal, 720);
  assert.equal(r.outorga.contrapartida, 300 * 3 * 1000);
  const p = calcular({ zona: 'ZR-2', lote: 600, mult: 1.5, valorVenal: 1000, regra: 'pl29' });
  assert.equal(p.outorga.contrapartida, 300 * 2 * 1000);
});
test('multiplicador limitado a 1,5 e a 1,0', () => {
  assert.equal(calcular({ zona: 'ZR-2', lote: 600, mult: 3 }).outorga.mult, 1.5);
  assert.equal(calcular({ zona: 'ZR-2', lote: 600, mult: 0.2 }).outorga.mult, 1);
  assert.equal(calcular({ zona: 'ZR-2', lote: 600, mult: 1 }).outorga.contrapartida, null);
});
test('vagas residenciais por zona (Tabela 09)', () => {
  assert.equal(vagasPorUH('ZR-4'), 3); assert.equal(vagasPorUH('ZR-2'), 2); assert.equal(vagasPorUH('ZR-1'), 1); assert.equal(vagasPorUH('ZEIS-1'), null);
  const r = calcular({ zona: 'ZR-2', lote: 5000, uh: 40 });
  assert.equal(r.vagas.total, 80); assert.equal(r.vagas.grandes15, 8); assert.equal(r.vagas.grandes32, 4); assert.equal(r.vagas.area, 900);
});
test('alertas: lote abaixo do mínimo, ZPE, UH>100 só no PL', () => {
  assert.equal(calcular({ zona: 'ZR-4', lote: 1000, testada: 10 }).alertas.length, 2);
  assert.ok(calcular({ zona: 'ZPE', lote: 1000 }).proibido);
  assert.equal(calcular({ zona: 'ZR-1', lote: 20000, uh: 120, regra: 'vigente' }).alertas.length, 0);
  assert.equal(calcular({ zona: 'ZR-1', lote: 20000, uh: 120, regra: 'pl29' }).alertas.length, 1);
});
