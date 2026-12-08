// Runs the Lambda handler as a plain HTTP server for local development:
//   DOCUMENT_SERVER_SECRET='<your local secret>' node lambda/sign-token/server.mjs
// then start the site with TOKEN_SERVER_URL=http://localhost:3001.

import { createServer } from 'node:http';
import { handler } from './index.mjs';

const PORT = Number(process.env.PORT ?? 3001);

createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);

    const result = await handler({
        requestContext: { http: { method: req.method, path: req.url } },
        headers: req.headers,
        body: Buffer.concat(chunks).toString('utf8'),
        isBase64Encoded: false,
    });

    res.writeHead(result.statusCode, result.headers);
    res.end(result.body);
}).listen(PORT, () => console.log(`sign-token listening on http://localhost:${PORT}`));
