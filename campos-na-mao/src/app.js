import { ZONAS, GRUPOS } from './zonas.js';
import { calcular } from './calc.js';
import { SECOES } from './links.js';

const $ = (id) => document.getElementById(id);
const nf = (n, d = 2) => n.toLocaleString('pt-BR', { maximumFractionDigits: d });
const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Hub
$('hub').innerHTML = SECOES.map((s) => `<section class="grp"><h3>${esc(s.titulo)}</h3><ul>${s.itens.map((i) => {
  const inner = `<span class="nm">${esc(i.nome)}</span><span class="ds">${esc(i.desc)}</span>`;
  return i.url ? `<li><a class="card" href="${esc(i.url)}" target="_blank" rel="noopener">${inner}<span class="tag ok">Abrir</span></a></li>`
    : `<li><div class="card off">${inner}<span class="tag">A definir</span></div></li>`;
}).join('')}</ul></section>`).join('');

// Zona select
$('zona').innerHTML = GRUPOS.map(([g, n]) => `<optgroup label="${esc(n)}">${ZONAS.filter((z) => z.g === g).map((z) => `<option value="${z.id}">${z.id}</option>`).join('')}</optgroup>`).join('');
$('zona').value = 'ZR-2';

const row = (k, v, nota) => `<div class="r"><dt>${k}</dt><dd>${v}${nota ? `<small>${nota}</small>` : ''}</dd></div>`;

function render() {
  const regra = $('regra').value;
  const r = calcular({ zona: $('zona').value, lote: $('lote').value, testada: $('testada').value, via: $('via').value, uh: $('uh').value, mult: $('mult').value, valorVenal: $('vv').value, regra });
  const al = r.alertas.map((a) => `<p class="al ${a.nivel}">${esc(a.txt)}</p>`).join('');
  if (r.proibido) { $('res').innerHTML = al; return; }
  const z = r.zona; let h = al + '<dl>';
  h += row('Recuo frontal', `${nf(r.recuos.frontal)} m`);
  h += row('Recuo de fundo', `${nf(r.recuos.fundo)} m`);
  h += row('Recuo lateral', `${nf(r.recuos.lateralTerreo)} m térreo · ${nf(r.recuos.lateralSuperior)} m 1º/2º pav. e sótão`, r.recuos.lateralFacultativo ? 'Facultativo em um dos lados no térreo. No pavimento superior vale o lado do menor recuo escolhido.' : '');
  h += row('Pavimentos máx.', z.pav);
  h += row('Lote mínimo / testada mínima', `${nf(z.lote, 0)} m² / ${nf(z.testada, 0)} m`);
  h += row('Taxa de ocupação', `${nf(z.to * 100, 0)}%`, r.areaProjecaoMax != null ? `Projeção máxima: ${nf(r.areaProjecaoMax)} m²` : '');
  h += row('Índice de aproveitamento', nf(z.ia), r.areaComputavelBasica != null ? `Área computável básica: ${nf(r.areaComputavelBasica)} m²` : '');
  h += row('Cobertura vegetal', z.cob == null ? 'Sem exigência na tabela' : `${z.cob}%`, r.coberturaMinima != null ? `Mínimo ${nf(r.coberturaMinima)} m², com ao menos 3 espécies nativas` : '');
  if (r.outorga.mult > 1 && r.outorga.soloCriado != null) {
    h += row('Solo criado (outorga)', `${nf(r.outorga.soloCriado)} m²`, `IA máx. ${nf(r.outorga.iaMax)} · área computável total ${nf(r.outorga.areaComputavelTotal)} m². Art. 34: (IAmáx ÷ IAbás − 1) × área do lote.`);
    h += row(`Contrapartida (${r.outorga.fator}× valor venal)`, r.outorga.contrapartida != null ? brl(r.outorga.contrapartida) : 'Informe o valor venal unitário');
  }
  if (r.vagas) h += row('Vagas (residencial)', r.vagas.total != null ? `${r.vagas.total} vagas · ${nf(r.vagas.area)} m²` : 'Consultar SEPLAN', r.vagas.total != null ? `${r.vagas.porUH} por unidade, vaga de 2,50 × 4,50 m.${r.vagas.grandes15 ? ` Acima de 35 vagas: ${r.vagas.grandes15} de 3×5 m e ${r.vagas.grandes32} de 3,20×6 m.` : ''}` : '');
  $('res').innerHTML = h + '</dl>';
  $('multv').textContent = `${nf(+$('mult').value, 2)}×`;
}
for (const id of ['zona', 'lote', 'testada', 'via', 'uh', 'mult', 'vv', 'regra']) $(id).addEventListener('input', render);
render();
