const TOKEN_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const TOKEN_LENGTH = 32;
const SESSION_ID_LENGTH = 16;

function getSecureRandomValues(byteCount: number): Uint8Array {
  const webCrypto = (globalThis as unknown as { crypto?: { getRandomValues<T extends ArrayBufferView>(a: T): T } }).crypto;
  if (!webCrypto || typeof webCrypto.getRandomValues !== "function") {
    throw new Error("Cryptographically secure random number generator is not available.");
  }
  const buffer = new Uint8Array(byteCount);
  webCrypto.getRandomValues(buffer);
  return buffer;
}

/**
 * Generates a session token using cryptographically secure random values with rejection sampling.
 */
export function generateSessionToken(length: number = TOKEN_LENGTH): string {
  let token = "";
  const alphabetLength = TOKEN_CHARS.length;
  const maxValidByte = 256 - (256 % alphabetLength);

  while (token.length < length) {
    const randomBytes = getSecureRandomValues((length - token.length) * 2);
    for (let i = 0; i < randomBytes.length && token.length < length; i++) {
      const byte = randomBytes[i];
      if (byte < maxValidByte) {
        token += TOKEN_CHARS[byte % alphabetLength];
      }
    }
  }
  return token;
}

/**
 * Generates a session ID.
 */
export function generateSessionId(length: number = SESSION_ID_LENGTH): string {
  return generateSessionToken(length);
}
