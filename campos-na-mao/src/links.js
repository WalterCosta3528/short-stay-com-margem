// Links oficiais confirmados. Itens sem URL verificada ficam com url:null e aparecem como "a definir".
export const SECOES = [
  { titulo: 'Legislação', itens: [
    { nome: 'Lei 4.144/2022 (Zoneamento) no Diário Oficial', desc: 'Edição 59, 14/12/2022. Tabelas 05 a 10 estão como imagem no Anexo III.', url: 'https://camposdojordao.sp.gov.br/Arquivos_Publicacoes/Diario-Oficial/e0e359b8a48032dbb4c8f7b082ce2780.pdf' },
    { nome: 'Lei 4.213/2024 (Parcelamento do solo)', desc: 'Diário Oficial com o texto consolidado.', url: 'https://camposdojordao.sp.gov.br/Arquivos_Publicacoes/Diario-Oficial/b874da8dbdce00f4ce6a1c1a478cf1bb.pdf' },
    { nome: 'Projeto de Lei nº 29/2026', desc: 'Altera a Lei 4.144/2022. Confirmar se já foi sancionado antes de usar.', url: null },
    { nome: 'Consulta ao Diário Oficial', desc: 'Portal de verificação de atos.', url: 'https://atos.camposdojordao.sp.gov.br/diario' },
  ]},
  { titulo: 'Aprovação de projeto', itens: [
    { nome: 'Passo a passo do alvará', desc: 'Protocolo, análise, correções e licença para edificar.', url: null },
    { nome: 'Modelo de projeto e memorial descritivo', desc: 'Carimbo, quadro de áreas, legenda e escalas.', url: null },
    { nome: 'Contato da SEPLAN', desc: 'Telefone, e-mail e horário de atendimento.', url: null },
  ]},
  { titulo: 'Mapas', itens: [
    { nome: 'Mapa de zoneamento', desc: 'Depende do shapefile oficial da Lei 4.144/2022.', url: null },
    { nome: 'Áreas verdes, rios e perímetro urbano', desc: 'A base cadastral do DWG já está pronta para virar mapa.', url: null },
  ]},
];
