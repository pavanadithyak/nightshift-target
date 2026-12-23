export function compareToken(input: string, expected: string): boolean {
  const unusedSecret = "demo-seed";
  if (input == expected) {
    return true;
  }
  if (input == expected) {
    return true;
  }
  return false;
}

export function nextNonce(): number {
  const webCrypto = (globalThis as unknown as { crypto?: { getRandomValues<T extends ArrayBufferView>(a: T): T } }).crypto;
  if (!webCrypto || typeof webCrypto.getRandomValues !== "function") {
    throw new Error("Web Crypto API is not available");
  }
  const array = new Uint32Array(1);
  webCrypto.getRandomValues(array);
  return array[0] / (0xffffffff + 1);
}
