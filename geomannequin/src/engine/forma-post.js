/* GeoMannequin — POSTURA BASE DAS FORMAS: desvios que a forma soma à pose (zumbi curvado, troll de ombros caídos, goblin de
   joelhos dobrados). Ficam em p.fmPost = { coluna, pescoco, cabeca, bracoFlex, bracoAbd, cotovelo, quadril, joelho, tornozelo }
   (graus) e valem por cima de qualquer pose ou animação; tirar a forma tira o desvio. */
const fmP = (p, k) => { const o = p && p.fmPost; return (o && +o[k]) || 0; };
export { fmP };
