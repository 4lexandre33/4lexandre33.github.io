/**
 * Motor narrativo — v4.3 · Dados do motor (tabelas, catálogos, léxicos) que o estado de uma obra referencia por identidade.
 * O checkpoint grava só o caminho destes objetos ({ $p }) e a retomada devolve o mesmo objeto — uma contagem por objeto
 * (Map com chave de objeto) continua achando a chave. O universo da obra NÃO entra aqui: ele é estado (pode mudar).
 */
import * as prosa from './prosa.js';
import * as mundo from './mundo.js';
import * as seres from './seres.js';
import * as enredo from './enredo.js';
import * as saga from './saga.js';
import * as afeto from './afeto.js';
import * as motivos from './motivos.js';
import * as obstaculos from './obstaculos.js';
import * as dialogo from './dialogo.js';
import * as discurso from './discurso.js';
import * as narrativa from './narrativa.js';
import * as agentes from './agentes.js';
import * as causal from './causal.js';
import * as rede from './rede.js';
import * as metas from './metas.js';
import * as tempo from './tempo.js';
import * as arcos from './arcos.js';
import * as objetivos from './objetivos.js';
import * as semantica from './semantica.js';
import * as criticos from './criticos.js';
import * as focalizacao from './focalizacao.js';
import * as nucleo from './nucleo.js';
import * as morfologia from './morfologia.js';
import * as multiverso from './multiverso.js';
import * as criatividade from './criatividade.js';
import * as catalogos from './catalogos/index.js';
import * as colocacoes from './dados/colocacoes.js';

/** Raízes dos dados do motor, por módulo (só os valores exportados que são dados; funções ficam de fora no percurso). */
export function dadosDoMotor() {
  return { prosa, mundo, seres, enredo, saga, afeto, motivos, obstaculos, dialogo, discurso, narrativa, agentes, causal, rede, metas, tempo, arcos, objetivos, semantica, criticos, focalizacao, nucleo, morfologia, multiverso, criatividade, catalogos, colocacoes };
}
