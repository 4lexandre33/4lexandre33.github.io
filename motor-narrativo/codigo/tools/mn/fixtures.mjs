/** Pacotes de teste do programa MN. Mares de Vidro é o universo livre de tests/integracao/sem-piloto.test.js (auditoria v5.46). */
export const pacoteMaresDeVidro = (M) => ({
  manifesto: { id: 'mares-de-vidro', nome: 'Mares de Vidro', versao: '1.0.0', formato: 1, enredo: 'generico', energia: 'brilho' },
  personagens: [
    { id: 'L', nome: 'Lara', genero: 'f', papel: 'protagonista', tracos: ['teimosa'], metas: ['achar o irmão', 'aprender a navegar sozinha'], voz: 'seco' },
    { id: 'N', nome: 'Nádia', genero: 'f', papel: 'protagonista', tracos: ['calma'], metas: ['pagar a dívida do barco'], voz: 'calmo' },
    { id: 'V', nome: 'Orestes', genero: 'm', papel: 'antagonista', tracos: ['frio'], metas: ['ficar com o porto'], voz: 'frio' },
    { id: 'C', nome: 'Caetano', genero: 'm', papel: 'aliado', tracos: ['falante'], metas: ['abrir uma taverna'], voz: 'debochado' },
  ],
  lugares: [
    { nome: 'o cais de vidro', amb: ['porto'], som: ['o tilintar das tábuas transparentes'], cheiro: ['sal e resina'], luz: ['o sol quebrado na água'], tato: ['a madeira fria e lisa'] },
    { nome: 'a casa de Lara', amb: ['casa'], som: ['a chaleira chiando'], cheiro: ['pão dormido'], luz: ['uma vela só'], tato: ['o chão de pedra gasto'] },
    { nome: 'o farol apagado', amb: ['ruína'], som: ['o vento nas frestas'], cheiro: ['óleo velho'], luz: ['a lanterna morta lá em cima'], tato: ['a escada úmida'] },
  ],
  regras: Object.fromEntries(M.EIXOS_REGRAS.map((e) => [e, { tipo: 'comum' }])),
  entidades: [{ id: 'mapa', nome: 'o mapa rasgado', tipo: 'objeto', origem: 'o farol apagado', funcao: 'pista' }, { id: 'chave', nome: 'a chave de cobre', tipo: 'objeto', origem: 'a casa de Orestes', funcao: 'revelação' }],
});
/** MN-J02 · segundo universo livre, sem magia nem combate: uma cidade de relojoeiros (mistério doméstico). */
export const pacoteCidadeDosRelogios = (M) => ({
  manifesto: { id: 'cidade-dos-relogios', nome: 'Cidade dos Relógios', versao: '1.0.0', formato: 1, enredo: 'generico', energia: 'nenhuma' },
  personagens: [
    { id: 'T', nome: 'Teodora', genero: 'f', papel: 'protagonista', tracos: ['metódica'], metas: ['descobrir quem parou o relógio da praça', 'manter a oficina do avô'], voz: 'seco' },
    { id: 'B', nome: 'Bruno', genero: 'm', papel: 'protagonista', tracos: ['curioso'], metas: ['pagar o aluguel da oficina'], voz: 'calmo' },
    { id: 'H', nome: 'Hélio', genero: 'm', papel: 'antagonista', tracos: ['cortês'], metas: ['comprar todas as oficinas da rua'], voz: 'frio' },
    { id: 'E', nome: 'Elisa', genero: 'f', papel: 'aliado', tracos: ['falante'], metas: ['abrir uma escola de ofícios'], voz: 'debochado' },
  ],
  lugares: [
    { nome: 'a oficina do avô', amb: ['oficina'], som: ['o tique-taque de vinte relógios'], cheiro: ['óleo fino e latão'], luz: ['a lâmpada de mesa'], tato: ['as pinças frias'] },
    { nome: 'a praça da torre', amb: ['praça'], som: ['os pombos e a fonte'], cheiro: ['pão da padaria'], luz: ['a sombra parada do ponteiro'], tato: ['o banco de ferro'] },
    { nome: 'o cartório velho', amb: ['repartição'], som: ['o carimbo batendo'], cheiro: ['papel úmido'], luz: ['a janela suja'], tato: ['o balcão gasto'] },
  ],
  regras: Object.fromEntries(M.EIXOS_REGRAS.map((e) => [e, { tipo: 'comum' }])),
  entidades: [{ id: 'engrenagem', nome: 'a engrenagem marcada', tipo: 'objeto', origem: 'a praça da torre', funcao: 'pista' }, { id: 'escritura', nome: 'a escritura da oficina', tipo: 'objeto', origem: 'o cartório velho', funcao: 'revelação' }],
});
