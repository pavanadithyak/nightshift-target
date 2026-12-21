const TOKEN_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const TOKEN_LENGTH = 32;
const SESSION_ID_LENGTH = 16;

/**
 * Generates a demo session token using Math.random().
 * This is not cryptographically secure and is for demos only.
 */
export function generateSessionToken(length: number = TOKEN_LENGTH): string {
  let token = "";
  for (let i = 0; i < length; i++) {
    const index = Math.floor(Math.random() * TOKEN_CHARS.length);
    token += TOKEN_CHARS[index];
  }
  return token;
}

/**
 * Generates a demo session ID using Math.random().
 */
export function generateSessionId(length: number = SESSION_ID_LENGTH): string {
  return generateSessionToken(length);
}
