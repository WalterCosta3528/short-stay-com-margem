// Tabela nº 08 (Coeficientes de ocupação do solo) e Tabela nº 09 (garagens) da Lei nº 4.144/2022, Anexo III.
// Transcrito do PDF oficial (págs. 127/129 e 128/129 do rodapé; 130 e 131 do arquivo), conferido linha a linha em ampliação.
// frontal/fundo = [Rua principal/panorâmica, Rua secundária/local]; lateral = [térreo/pilotis, 1º-2º pav. e sótão]
// star = recuo lateral do térreo facultativo em um dos lados (nota (*) da tabela). cob = % mínimo de cobertura vegetal (null = "-" ou em branco na tabela).
export const ZONAS = [
  { id: 'ZCI-1', g: 'ZCI', frontal: [4, 4], fundo: [4, 4], lateral: [2.5, 2.5], star: true, lote: 500, to: 0.5, ia: 1, testada: 20, pav: 2, cob: null, cobBranco: true },
  { id: 'ZCI-2', g: 'ZCI', frontal: [4, 4], fundo: [4, 4], lateral: [2.5, 2.5], star: false, lote: 4000, to: 1, ia: 1, testada: 50, pav: 2, cob: null, cobBranco: true },
  { id: 'ZCI-3', g: 'ZCI', frontal: [4, 4], fundo: [4, 4], lateral: [2.5, 2.5], star: true, lote: 500, to: 0.7, ia: 1.4, testada: 20, pav: 3, cob: 20 },
  { id: 'ZCI-4', g: 'ZCI', frontal: [4, 4], fundo: [4, 4], lateral: [2.5, 2.5], star: false, lote: 500, to: 0.6, ia: 1, testada: 20, pav: 2, cob: 30 },
  { id: 'ZCI-5', g: 'ZCI', frontal: [7, 7], fundo: [3, 3], lateral: [3, 3], star: false, lote: 3000, to: 0.1, ia: 0.2, testada: 40, pav: 2, cob: 80 },
  { id: 'ZCI-6', g: 'ZCI', frontal: [7, 7], fundo: [3, 3], lateral: [3, 3], star: false, lote: 5000, to: 0.1, ia: 0.2, testada: 40, pav: 2, cob: 80 },
  { id: 'ZC-1', g: 'ZC', frontal: [3, 3], fundo: [3, 3], lateral: [1.5, 3], star: true, lote: 250, to: 0.7, ia: 1.5, testada: 10, pav: 3, cob: null },
  { id: 'ZC-2', g: 'ZC', frontal: [4, 4], fundo: [4, 4], lateral: [1.5, 3], star: false, lote: 500, to: 0.5, ia: 1.5, testada: 20, pav: 3, cob: null },
  { id: 'ZC-3', g: 'ZC', frontal: [4, 4], fundo: [4, 4], lateral: [1.5, 3], star: true, lote: 750, to: 0.45, ia: 1.35, testada: 20, pav: 3, cob: null },
  { id: 'ZC-4', g: 'ZC', frontal: [4, 3], fundo: [3, 4], lateral: [1.5, 3], star: true, lote: 250, to: 0.5, ia: 1, testada: 10, pav: 3, cob: 40 },
  { id: 'ZC-5', g: 'ZC', frontal: [5, 4], fundo: [4, 5], lateral: [2, 4], star: false, lote: 500, to: 0.4, ia: 0.8, testada: 15, pav: 3, cob: 50 },
  { id: 'ZC-6', g: 'ZC', frontal: [7, 5], fundo: [5, 7], lateral: [3, 5], star: false, lote: 1000, to: 0.3, ia: 0.6, testada: 20, pav: 3, cob: 60 },
  { id: 'ZC-7', g: 'ZC', frontal: [7, 7], fundo: [7, 7], lateral: [3, 5], star: false, lote: 2500, to: 0.2, ia: 0.4, testada: 20, pav: 3, cob: 70 },
  { id: 'ZEIS-1', g: 'ZEIS', frontal: [2, 2], fundo: [2, 2], lateral: [1.5, 1.5], star: true, lote: 125, to: 0.6, ia: 1.2, testada: 5, pav: 2, cob: 30 },
  { id: 'ZEIS-2', g: 'ZEIS', frontal: [4, 3], fundo: [3, 4], lateral: [1.5, 3], star: false, lote: 250, to: 0.5, ia: 1, testada: 10, pav: 2, cob: 40 },
  { id: 'ZR-1', g: 'ZR', frontal: [4, 3], fundo: [3, 4], lateral: [1.5, 3], star: true, lote: 250, to: 0.5, ia: 1, testada: 10, pav: 2, cob: 40 },
  { id: 'ZR-2', g: 'ZR', frontal: [5, 4], fundo: [4, 5], lateral: [2, 4], star: false, lote: 500, to: 0.4, ia: 0.8, testada: 15, pav: 2, cob: 50 },
  { id: 'ZR-3', g: 'ZR', frontal: [7, 5], fundo: [5, 7], lateral: [3, 5], star: false, lote: 1000, to: 0.3, ia: 0.6, testada: 20, pav: 2, cob: 60 },
  { id: 'ZR-4', g: 'ZR', frontal: [7, 7], fundo: [7, 7], lateral: [3, 5], star: false, lote: 2500, to: 0.2, ia: 0.4, testada: 30, pav: 2, cob: 70 },
  { id: 'ZR-5', g: 'ZR', frontal: [10, 10], fundo: [10, 10], lateral: [10, 10], star: false, lote: 5000, to: 0.1, ia: 0.2, testada: 50, pav: 2, cob: 80 },
  { id: 'ZRU', g: 'ZRU', frontal: [20, 20], fundo: [20, 20], lateral: [10, 10], star: false, lote: 30000, to: 0.1, ia: 0.2, testada: 50, pav: 2, cob: 80 },
  { id: 'ZPE', g: 'ZPE', proibido: true },
];
export const GRUPOS = [['ZCI', 'Zonas comerciais e industriais (ZCI)'], ['ZC', 'Zonas comerciais (ZC)'], ['ZEIS', 'Interesse social (ZEIS)'], ['ZR', 'Zonas residenciais (ZR)'], ['ZRU', 'Zona rural (ZRU)'], ['ZPE', 'Preservação especial (ZPE)']];

// Tabela nº 09: residencial, vagas por unidade habitacional (vaga = 11,25 m², 2,5 x 4,5 m). Zonas não listadas na tabela => null.
export const VAGAS_RESIDENCIAL = {
  3: ['ZC-7', 'ZR-4', 'ZR-5', 'ZRU'],
  2: ['ZC-5', 'ZR-2', 'ZC-6', 'ZR-3'],
  1: ['ZC-1', 'ZC-2', 'ZC-3', 'ZC-4', 'ZR-1', 'ZCI-1', 'ZCI-2'],
};
export const AREA_VAGA = 11.25;
