# sign-token

Signs editor configs for the site's Document Server (`customFields.documentServer`), so
its JWT secret is not shipped in the site bundle. The site calls it through
`src/utils/signToken.ts`.

`POST {"payload": {...}}` → `{"token": "<HS256 JWT>"}`. `GET` is a health check.

It signs only the two payloads the site sends:

- an editor config (`document` is an object) with only the top-level fields of the `Config`
  type: `document`, `documentType`, `editorConfig`, `events`, `height`, `token`, `type`,
  `width` (`EDITOR_CONFIG_FIELDS`). Any other top-level field is refused, since the
  Document Server reads those as other kinds of token: command service and conversion
  (`c`, `key`, `url`), insertImage and setHistoryData (`images`, `changesUrl`), and WOPI
  (`fileInfo`, `userAuth`), whose URLs it fetches. `editorConfig.ds_*` fields are refused
  too: the server stamps them itself, and `ds_sessionTimeConnect` marks a session token;
- a compare request for `setRequestedDocument`: `{c: "compare", fileType, url}` and nothing else.

Anything else is refused. The Document Server verifies browser, command service and
conversion tokens with the same secret, so signing an arbitrary payload would hand out
command service tokens (`{c: "drop", key}`) and conversion tokens. `document.url` and the
compare `url` must also be on `ALLOWED_FILE_HOSTS`, and `editorConfig.callbackUrl` on
`ALLOWED_CALLBACK_HOSTS`. Anyone can call it, so without these checks it would sign any file
for our Document Server. Visitors who want
their own files set their own server and secret in the Playground settings; those configs
are signed in the browser and never reach this function.

Every token carries `iat` and an `exp` of `TOKEN_TTL_SECONDS` (5 minutes by default), set
last, replacing any the client sent, so a client cannot choose its own. The site signs right before it uses a
token, and the Document Server checks an editor token only when the document opens, so the
short lifetime only limits how long a token can be replayed.

No bundled dependencies: Node.js 20+ built-ins, plus `@aws-sdk/client-secrets-manager`, which
the Lambda runtime ships and which is loaded only when `DOCUMENT_SERVER_SECRET_ID` is set.

## Environment

| Variable | Default |
| --- | --- |
| `DOCUMENT_SERVER_SECRET_ID` | in AWS: name of the Secrets Manager secret (plain SecretString) holding the Document Server's `services.CoAuthoring.secret.browser`; read at run time |
| `SECRET_CACHE_SECONDS` | `300`: how long a value read from Secrets Manager is used before it is read again |
| `DOCUMENT_SERVER_SECRET` | local runs only, used when `DOCUMENT_SERVER_SECRET_ID` is not set: the secret itself |
| `ALLOWED_ORIGINS` | `https://api.onlyoffice.com,https://api.teamlab.info,https://api.onlyoffice.io,http://localhost:3000` |
| `ALLOWED_FILE_HOSTS` | `static.onlyoffice.com,api.onlyoffice.com,api.teamlab.info,api.onlyoffice.io` |
| `ALLOWED_CALLBACK_HOSTS` | `api.docs.onlyoffice.com,api.docs.teamlab.info` |
| `TOKEN_TTL_SECONDS` | `300` |

## AWS

- Runtime `nodejs22.x`, handler `index.handler`, package `index.mjs` only.
- Function URL, auth type `AWS_IAM`, reachable only through the site distribution: its
  origin access control (origin type `lambda`) signs every request, and the invoke
  permissions name that distribution only. A direct call to the URL gets 403.
- CloudFront signs a POST body only with its SHA-256 from the viewer, so the site sends
  `x-amz-content-sha256` (the hex SHA-256 of the body, see `src/utils/signToken.ts`).
  A client that leaves it out gets 403 from the function URL.
- Do **not** turn on CORS on the function URL: the handler
  sends its own CORS headers, and duplicated headers make the browser reject the response.
- CloudFront behaviour `/sign-token` on the site distribution, with the function URL as the
  origin: methods `GET, HEAD, OPTIONS, PUT, POST, PATCH, DELETE`, cache policy
  `CachingDisabled`, origin request policy `AllViewerExceptHostHeader`. The site calls
  `${siteUrl}/sign-token` unless `TOKEN_SERVER_URL` is set at build time.
- Set reserved concurrency (for example 10) to cap cost if someone floods it.
- The secret lives in Secrets Manager only. The function's role may `GetSecretValue` on that
  one secret; the environment holds its name. Never put the value in the environment, the
  Terraform state or this repo. A new value reaches running instances within
  `SECRET_CACHE_SECONDS`, without a deploy; if Secrets Manager fails, the last value read
  keeps being used and it is asked again after 30 seconds (or `SECRET_CACHE_SECONDS`, if
  shorter), not on every request. The runtime ships `@aws-sdk/client-secrets-manager`
  (Node.js 18 and later runtimes include the AWS SDK for JavaScript v3).

## Deploy

The function, its Function URL, environment and the CloudFront behaviour are set up once in
the infra repo, under `lambda-test/api-site-sign-token/` and `lambda-prod/api-site-sign-token/`
(`tf-resources/` for Terraform, `src/` for the package), like `api-site-redirects`. After
that, run the **Deploy Sign Token** workflow (`.github/workflows/deploy-sign-token.yaml`)
for `testing` or `production`: it checks the handler, copies `index.mjs` into `src/`, runs
`terraform apply`, and calls `GET /sign-token` on the site. It never sees the secret: the
deploy key may not read it.

Deploy it to a site mode before the site build that calls it, or the site's editors load
without a token and the Document Server refuses them.

## Local

```sh
DOCUMENT_SERVER_SECRET='<your local secret>' node lambda/sign-token/server.mjs   # port 3001, PORT to change
TOKEN_SERVER_URL=http://localhost:3001 npm run start
```
