/** MN-L01 · pré-carga que proíbe rede, DNS, subprocessos e GPU: qualquer tentativa lança erro e é contada em stderr. */
import net from 'node:net'; import tls from 'node:tls'; import http from 'node:http'; import https from 'node:https'; import dns from 'node:dns'; import cp from 'node:child_process';
const proibir = (nome) => () => { process.stderr.write(`SEM-REDE: tentativa de ${nome}\n`); throw new Error(`perfil offline: ${nome} proibido`); };
for (const [o, ks, n] of [[net, ['connect', 'createConnection'], 'net'], [tls, ['connect'], 'tls'], [http, ['request', 'get'], 'http'], [https, ['request', 'get'], 'https'], [dns, ['lookup', 'resolve'], 'dns'], [cp, ['spawn', 'exec', 'execFile', 'fork', 'spawnSync', 'execSync', 'execFileSync'], 'subprocesso']]) for (const k of ks) o[k] = proibir(`${n}.${k}`);
globalThis.fetch = proibir('fetch'); globalThis.WebSocket = proibir('WebSocket');
Object.defineProperty(globalThis, 'navigator', { value: { gpu: undefined, hardwareConcurrency: 1 }, configurable: true });
(await import('node:module')).syncBuiltinESMExports(); // importações nomeadas (import { request } from 'node:http') também veem a proibição
