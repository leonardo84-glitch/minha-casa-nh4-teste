// Proteção do site de teste: senha em todas as páginas e arquivos (Basic Auth).
// A senha fica na variável de ambiente SITE_SENHA da Vercel, nunca no código.
// Sem a variável, o site fica fechado para todos.
export const config = { matcher: '/((?!robots\\.txt).*)' };

export default function middleware(request) {
  const senha = process.env.SITE_SENHA;
  const auth = request.headers.get('authorization') || '';
  if (senha && auth.startsWith('Basic ')) {
    try {
      const dec = atob(auth.slice(6));
      const pass = dec.slice(dec.indexOf(':') + 1);
      if (pass === senha) {
        return new Response(null, { headers: { 'x-middleware-next': '1' } });
      }
    } catch (e) {}
  }
  return new Response('Acesso restrito. Informe usuário e senha.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Minha Casa NH4 - teste", charset="UTF-8"',
      'X-Robots-Tag': 'noindex, nofollow',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
