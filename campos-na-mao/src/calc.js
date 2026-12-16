import { ZONAS, VAGAS_RESIDENCIAL, AREA_VAGA } from './zonas.js';

export const FATOR_OUTORGA_MAX = 1.5; // Art. 33 (Lei 4.144/2022; mantido no PL 29/2026)
export const CONTRAPARTIDA = { vigente: 3, pl29: 2 }; // Art. 36: 3x (vigente) / 2x valor venal unitário (PL 29/2026, Art. 14)

export const zonaPorId = (id) => ZONAS.find((z) => z.id === id);
export function vagasPorUH(zonaId) {
  for (const [n, ids] of Object.entries(VAGAS_RESIDENCIAL)) if (ids.includes(zonaId)) return +n;
  return null;
}
const r2 = (n) => Math.round(n * 100) / 100;

/**
 * Calcula os parâmetros urbanísticos indicativos de um lote.
 * in: { zona, lote(m²), testada(m), via: 'principal'|'secundaria', uh, mult(1..1.5), valorVenal(R$/m²), regra: 'vigente'|'pl29' }
 */
export function calcular(inp) {
  const z = zonaPorId(inp.zona);
  const out = { zona: z, alertas: [], ok: true };
  if (!z) return { ...out, ok: false, alertas: [{ nivel: 'erro', txt: 'Escolha uma zona.' }] };
  if (z.proibido) return { ...out, proibido: true, alertas: [{ nivel: 'erro', txt: 'ZPE: zona para formação de parque urbano. A Tabela nº 08 proíbe construir.' }] };
  const lote = +inp.lote || 0, testada = +inp.testada || 0, i = inp.via === 'secundaria' ? 1 : 0;
  out.recuos = {
    frontal: z.frontal[i], fundo: z.fundo[i], lateralTerreo: z.lateral[0], lateralSuperior: z.lateral[1], lateralFacultativo: z.star,
  };
  out.minimos = { lote: z.lote, testada: z.testada, pav: z.pav };
  if (lote > 0) {
    if (lote < z.lote) out.alertas.push({ nivel: 'aviso', txt: `Área do lote (${r2(lote)} m²) abaixo do mínimo da zona (${z.lote} m²). A tabela rege o parcelamento; para lote já existente e aprovado, confirmar o tratamento com a SEPLAN.` });
    out.areaProjecaoMax = r2(lote * z.to);
    out.areaComputavelBasica = r2(lote * z.ia);
    out.coberturaMinima = z.cob == null ? null : r2((lote * z.cob) / 100);
  }
  if (testada > 0 && testada < z.testada) out.alertas.push({ nivel: 'aviso', txt: `Testada (${testada} m) abaixo do mínimo da zona (${z.testada} m).` });
  out.cobertura = { pct: z.cob, semExigencia: z.cob == null, branco: !!z.cobBranco };
  // outorga onerosa (Arts. 33 a 36)
  const mult = Math.min(Math.max(+inp.mult || 1, 1), FATOR_OUTORGA_MAX);
  out.outorga = { mult, iaMax: r2(z.ia * mult) };
  if (lote > 0) {
    out.outorga.areaComputavelTotal = r2(lote * z.ia * mult);
    out.outorga.soloCriado = r2((mult - 1) * lote); // Art. 34: Asc = (IAmax/IAbas - 1) x Alg
    const fator = CONTRAPARTIDA[inp.regra === 'pl29' ? 'pl29' : 'vigente'];
    out.outorga.fator = fator;
    const vv = +inp.valorVenal || 0;
    out.outorga.contrapartida = mult > 1 && vv > 0 ? r2(out.outorga.soloCriado * fator * vv) : null;
  }
  // vagas (Tabela 09) - uso residencial
  const uh = Math.floor(+inp.uh || 0);
  if (uh > 0) {
    const v = vagasPorUH(z.id);
    out.vagas = { porUH: v, uh };
    if (v == null) out.alertas.push({ nivel: 'aviso', txt: `A Tabela nº 09 não lista ${z.id} para uso residencial. Consultar a SEPLAN (no PL 29/2026, HIS em ZEIS: até 0,50 vaga/UH).` });
    else {
      out.vagas.total = uh * v;
      out.vagas.area = r2(out.vagas.total * AREA_VAGA);
      if (out.vagas.total > 35) { out.vagas.grandes15 = Math.ceil(out.vagas.total * 0.1); out.vagas.grandes32 = Math.ceil(out.vagas.total * 0.05); }
    }
    if (uh > 100 && inp.regra === 'pl29') out.alertas.push({ nivel: 'aviso', txt: 'PL 29/2026 (Art. 15): máximo de 100 unidades por empreendimento (exceto HIS em ZEIS) e análise com EIV.' });
  }
  return out;
}
