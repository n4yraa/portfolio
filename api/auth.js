export default function handler(request, response) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    response.status(500).send('Missing GITHUB_CLIENT_ID env var');
    return;
  }

  const proto = request.headers['x-forwarded-proto'] || 'https';
  const host = request.headers.host;
  const redirectUri = `${proto}://${host}/api/callback`;

  const url =
    'https://github.com/login/oauth/authorize' +
    `?client_id=${encodeURIComponent(clientId)}` +
    '&scope=public_repo' +
    `&redirect_uri=${encodeURIComponent(redirectUri)}`;

  response.writeHead(302, { Location: url });
  response.end();
}
