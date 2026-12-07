import { nanoid } from "nanoid";

const encoder = new TextEncoder();
let opening: Promise<CryptoKeyPair> | undefined;

function base64url(value: ArrayBuffer | Uint8Array) {
  return btoa(String.fromCharCode(...new Uint8Array(value as ArrayBuffer))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function loadKeys(): Promise<CryptoKeyPair> {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("jotpoc-device-keys", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("keys");
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
  try {
    const stored = await new Promise<CryptoKeyPair | undefined>((resolve, reject) => {
      const request = db.transaction("keys").objectStore("keys").get("signing");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    if (stored) return stored;
    const keys = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, false, ["sign", "verify"]);
    return await new Promise<CryptoKeyPair>((resolve, reject) => {
      const transaction = db.transaction("keys", "readwrite");
      const store = transaction.objectStore("keys");
      const read = store.get("signing");
      let selected = keys;
      read.onsuccess = () => {
        if (read.result) selected = read.result;
        else store.add(keys, "signing");
      };
      transaction.oncomplete = () => resolve(selected);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}

function signingKeys() {
  return opening ??= loadKeys().catch(error => { opening = undefined; throw error; });
}

export async function devicePublicKey() {
  const { publicKey } = await signingKeys();
  const { x, y } = await crypto.subtle.exportKey("jwk", publicKey);
  return { kty: "EC", crv: "P-256", x, y };
}

export async function deviceAiHeaders(url: string, token: string) {
  const target = new URL(url);
  const header = { typ: "dpop+jwt", alg: "ES256", jwk: await devicePublicKey() };
  const claims = { htm: "POST", htu: target.origin + target.pathname, iat: Math.floor(Date.now() / 1000),
    jti: nanoid(), ath: base64url(await crypto.subtle.digest("SHA-256", encoder.encode(token))) };
  const message = [header, claims].map(value => base64url(encoder.encode(JSON.stringify(value)))).join(".");
  const { privateKey } = await signingKeys();
  const signature = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, privateKey, encoder.encode(message));
  return { Authorization: `DPoP ${token}`, DPoP: message + "." + base64url(signature) };
}
