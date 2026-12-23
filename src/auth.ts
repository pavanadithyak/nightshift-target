const TOKEN_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const TOKEN_LENGTH = 32;
const SESSION_ID_LENGTH = 16;

function getCrypto(): { getRandomValues<T extends ArrayBufferView>(array: T): T } {
  const webCrypto = (globalThis as unknown as { crypto?: { getRandomValues<T extends ArrayBufferView>(a: T): T } }).crypto;
  if (!webCrypto || typeof webCrypto.getRandomValues !== "function") {
    throw new Error("Cryptographically secure random number generator is unavailable.");
  }
  return webCrypto;
}

export function generateSessionToken(length: number = TOKEN_LENGTH): string {
  const crypto = getCrypto();
  const maxValid = 256 - (256 % TOKEN_CHARS.length);
  let token = "";
  const buf = new Uint8Array(1);

  while (token.length < length) {
    crypto.getRandomValues(buf);
    const val = buf[0];
    if (val < maxValid) {
      const index = val % TOKEN_CHARS.length;
      token += TOKEN_CHARS[index];
    }
  }
  return token;
}

export function generateSessionId(length: number = SESSION_ID_LENGTH): string {
  return generateSessionToken(length);
}
