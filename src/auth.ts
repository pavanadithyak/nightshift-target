const TOKEN_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const TOKEN_LENGTH = 32;
const SESSION_ID_LENGTH = 16;

/**
 * Generates a demo session token using (globalThis.crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000).
 * This is not cryptographically secure and is for demos only.
 */
export function generateSessionToken(length: number = TOKEN_LENGTH): string {
  let token = "";
  for (let i = 0; i < length; i++) {
    const index = Math.floor((globalThis.crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000) * TOKEN_CHARS.length);
    token += TOKEN_CHARS[index];
  }
  return token;
}

/**
 * Generates a demo session ID using (globalThis.crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000).
 */
export function generateSessionId(length: number = SESSION_ID_LENGTH): string {
  return generateSessionToken(length);
}
