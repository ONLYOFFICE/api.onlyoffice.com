// Signs editor configs for the site's own Document Server, so its JWT secret
// never reaches the browser. Runs as an AWS Lambda behind a function URL
// (payload format 2.0); server.mjs runs the same handler locally.
//
// It is a signing service open to the web, so it does not sign whatever it is
// sent: the document and callback URLs must point at hosts we trust.
// Visitors who want to open their own files use their own Document Server and
// secret from the Playground settings, and sign in the browser.

import { createHmac } from 'node:crypto';

const list = (value, fallback) =>
    (value ?? fallback).split(',').map((item) => item.trim()).filter(Boolean);

const SECRET = process.env.DOCUMENT_SERVER_SECRET;

const ALLOWED_ORIGINS = list(
    process.env.ALLOWED_ORIGINS,
    'https://api.onlyoffice.com,https://api.teamlab.info,https://api.onlyoffice.io,http://localhost:3000',
);

// Where documents may be opened from.
const ALLOWED_FILE_HOSTS = list(
    process.env.ALLOWED_FILE_HOSTS,
    'static.onlyoffice.com,api.onlyoffice.com,api.teamlab.info,api.onlyoffice.io',
);

// Where the Document Server may send callbacks. The Playground points them at
// the Document Server itself, which ignores them.
const ALLOWED_CALLBACK_HOSTS = list(
    process.env.ALLOWED_CALLBACK_HOSTS,
    'api.docs.onlyoffice.com,api.docs.teamlab.info',
);

// How long a token is valid. The site signs right before it uses a token (the
// editor opens at once; the compare request is signed in onDocumentReady), and
// the Document Server checks an editor token only when the document opens, so a
// short lifetime costs nothing and limits how long a token can be replayed.
const TOKEN_TTL_SECONDS = Number(process.env.TOKEN_TTL_SECONDS ?? 300);

const MAX_BODY_BYTES = 64 * 1024;

const base64url = (input) => Buffer.from(input).toString('base64url');

export function sign(payload, secret) {
    const header = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const body = base64url(JSON.stringify(payload));
    const signature = createHmac('sha256', secret).update(`${header}.${body}`).digest('base64url');
    return `${header}.${body}.${signature}`;
}

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

function checkUrl(value, hosts, field) {
    if (value === undefined || value === '') return null;
    if (typeof value !== 'string') return `${field} must be a string`;

    let url;
    try {
        url = new URL(value);
    } catch {
        return `${field} is not a valid URL`;
    }
    if (url.protocol !== 'https:') return `${field} must use https`;
    if (!hosts.includes(url.hostname)) return `${field} host ${url.hostname} is not allowed`;
    return null;
}

// The Document Server verifies browser, command service and conversion tokens
// with the same secret, so only the two shapes the site sends are signed;
// anything else, such as { c: "drop", key } for the command service, is refused.
const COMPARE_FIELDS = new Set(['c', 'fileType', 'url']);

// The top-level fields of an editor config (the `Config` type in
// @onlyoffice/doceditor-types), and nothing else. The Document Server reads
// other top-level fields as other kinds of token: `c`, `key`, `url` for the
// command service and conversion, `payload` and `query` that it flattens into
// the token, `images` and `changesUrl` whose URLs it fetches, and `fileInfo`
// with `userAuth` for WOPI, where it fetches and saves the file through a host
// the token names. Allowing only the config's own fields also refuses any such
// field a later Document Server version starts reading.
const EDITOR_CONFIG_FIELDS = new Set([
    'document', 'documentType', 'editorConfig', 'events', 'height', 'token', 'type', 'width',
]);

// The Document Server stamps `ds_*` fields into its own tokens:
// `editorConfig.ds_sessionTimeConnect` is what makes a token a session token.
const isServerField = (field) => field.startsWith('ds_');

function validateEditorConfig(payload) {
    for (const field of Object.keys(payload)) {
        if (!EDITOR_CONFIG_FIELDS.has(field)) return `${field} is not allowed in an editor config`;
    }

    const error = checkUrl(payload.document.url, ALLOWED_FILE_HOSTS, 'document.url');
    if (error) return error;

    if (payload.editorConfig !== undefined) {
        if (!isObject(payload.editorConfig)) return 'editorConfig must be an object';
        for (const field of Object.keys(payload.editorConfig)) {
            if (isServerField(field)) return `editorConfig.${field} is not allowed in an editor config`;
        }
        return checkUrl(payload.editorConfig.callbackUrl, ALLOWED_CALLBACK_HOSTS, 'editorConfig.callbackUrl');
    }
    return null;
}

// setRequestedDocument for comparing: { c: "compare", fileType, url }.
function validateCompare(payload) {
    for (const field of Object.keys(payload)) {
        if (!COMPARE_FIELDS.has(field)) return `${field} is not allowed in a compare request`;
    }
    if (!payload.url) return 'url is required';
    return checkUrl(payload.url, ALLOWED_FILE_HOSTS, 'url');
}

// Returns the reason the payload is refused, or null.
export function validate(payload) {
    if (!isObject(payload)) return 'payload must be an object';
    if (isObject(payload.document)) return validateEditorConfig(payload);
    if (payload.c === 'compare') return validateCompare(payload);
    return 'payload must be an editor config or a compare request';
}

function respond(statusCode, body, origin) {
    const headers = { 'Content-Type': 'application/json', Vary: 'Origin' };
    if (origin) {
        headers['Access-Control-Allow-Origin'] = origin;
        headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
        // x-amz-content-sha256: the body hash CloudFront needs to sign a POST to the function URL.
        headers['Access-Control-Allow-Headers'] = 'Content-Type, x-amz-content-sha256';
        headers['Access-Control-Max-Age'] = '86400';
    }
    return { statusCode, headers, body: body === undefined ? '' : JSON.stringify(body) };
}

export async function handler(event) {
    const method = event.requestContext?.http?.method ?? 'GET';
    const requestOrigin = event.headers?.origin;
    const origin = ALLOWED_ORIGINS.includes(requestOrigin) ? requestOrigin : null;

    if (method === 'OPTIONS') return respond(origin ? 204 : 403, undefined, origin);
    if (method === 'GET') return respond(200, { status: 'ok' }, origin);
    if (method !== 'POST') return respond(405, { error: 'method not allowed' }, origin);
    if (!origin) return respond(403, { error: 'origin not allowed' }, null);

    if (!SECRET) {
        console.error('DOCUMENT_SERVER_SECRET is not set');
        return respond(500, { error: 'server is not configured' }, origin);
    }

    const raw = event.isBase64Encoded
        ? Buffer.from(event.body ?? '', 'base64').toString('utf8')
        : (event.body ?? '');
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return respond(413, { error: 'payload too large' }, origin);

    let request;
    try {
        request = JSON.parse(raw);
    } catch {
        return respond(400, { error: 'body is not valid JSON' }, origin);
    }

    const payload = request?.payload;
    const error = validate(payload);
    if (error) return respond(400, { error }, origin);

    // Set last, so they replace any iat or exp the client sent.
    const iat = Math.floor(Date.now() / 1000);
    const token = sign({ ...payload, iat, exp: iat + TOKEN_TTL_SECONDS }, SECRET);
    return respond(200, { token }, origin);
}
