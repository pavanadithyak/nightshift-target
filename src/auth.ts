const TOKEN_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const TOKEN_LENGTH = 32;
const SESSION_ID_LENGTH = 16;

function getSecureRandomBytes(length: number): Uint8Array {
  const webCrypto = (globalThis as unknown as { crypto?: { getRandomValues<T extends ArrayBufferView>(a: T): T } }).crypto;
  if (!webCrypto || typeof webCrypto.getRandomValues !== "function") {
    throw new Error("Cryptographically secure random number generator is not available.");
  }
  const array = new Uint8Array(length);
  webCrypto.getRandomValues(array);
  return array;
}

export function generateSessionToken(length: number = TOKEN_LENGTH): string {
  const alphabetLength = TOKEN_CHARS.length;
  const maxValidByte = 256 - (256 % alphabetLength);
  let token = "";
  
  while (token.length < length) {
    const needed = length - token.length;
    const bytes = getSecureRandomBytes(needed * 2);
    for (let i = 0; i < bytes.length && token.length < length; i++) {
      const byte = bytes[i];
      if (byte < maxValidByte) {
        token += TOKEN_CHARS[byte % alphabetLength];
      }
    }
  }
  
  return token;
}

export function generateSessionId(length: number = SESSION_ID_LENGTH): string {
  return generateSessionToken(length);
}
