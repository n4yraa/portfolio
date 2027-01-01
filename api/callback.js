export default async function handler(request, response) {
  const code = request.query?.code;
  if (!code) {
    response.status(400).send('Missing OAuth code');
    return;
  }

  const result = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });

  const data = await result.json();

  if (!data.access_token) {
    response.status(500).send(data.error_description || data.error || 'OAuth failed');
    return;
  }

  response.writeHead(302, {
    Location: `/admin/#token=${encodeURIComponent(data.access_token)}`,
  });
  response.end();
}
