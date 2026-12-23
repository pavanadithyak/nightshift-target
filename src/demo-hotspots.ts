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
  return Math.random();
}
