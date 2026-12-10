/**
 * T19 no navegador · chama a API da Anthropic com a chave do próprio usuário.
 * Só roda quando a IA está ligada nas configurações e o usuário clica em "Revisar com IA".
 * Use só em textos seus (ou com permissão do autor): o trecho é enviado à API.
 */
export function criarChamadaClaude({ chave, modelo }) {
  return (prompt) => new Promise((resolve, reject) => {
    if (!chave) return reject(new Error('Falta a chave da API nas configurações'));
    if (typeof GM_xmlhttpRequest !== 'function') return reject(new Error('GM_xmlhttpRequest indisponível'));
    GM_xmlhttpRequest({
      method: 'POST',
      url: 'https://api.anthropic.com/v1/messages',
      headers: {
        'content-type': 'application/json',
        'x-api-key': chave,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      data: JSON.stringify({ model: modelo, max_tokens: 4000, messages: [{ role: 'user', content: prompt }] }),
      onload: (res) => {
        try {
          const j = JSON.parse(res.responseText);
          if (j.error) return reject(new Error(j.error.message));
          resolve((j.content || []).map((c) => c.text || '').join(''));
        } catch (e) {
          reject(e);
        }
      },
      onerror: () => reject(new Error('Falha de rede ao chamar a IA')),
    });
  });
}
