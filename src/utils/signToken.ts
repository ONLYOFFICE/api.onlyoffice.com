// Signs a Document Server payload (an editor config, or a method payload such as
// setRequestedDocument) as an HS256 JWT.
//
// - With a secret, signs in the browser. Used only for a visitor's own Document
//   Server, set in the Playground settings, so the secret is theirs.
// - Without one, asks the token server (lambda/sign-token), which holds the
//   site's Document Server secret and signs only payloads that open our files.

const base64url = (bytes: Uint8Array): string => {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

async function signInBrowser(payload: object, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const header = base64url(encoder.encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const body = base64url(encoder.encode(JSON.stringify(payload)));

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(`${header}.${body}`));

  return `${header}.${body}.${base64url(new Uint8Array(signature))}`;
}

async function signOnServer(payload: object, tokenServer: string): Promise<string> {
  const response = await fetch(tokenServer, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ payload }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || typeof result.token !== "string") {
    throw new Error(`Token server refused to sign the config: ${result.error ?? response.status}`);
  }
  return result.token;
}

export async function signToken(
  payload: object,
  { secret, tokenServer }: { secret?: string; tokenServer?: string },
): Promise<string | null> {
  if (secret) return signInBrowser(payload, secret);
  if (tokenServer) return signOnServer(payload, tokenServer);
  return null;
}
