export function meanPair(a: number, b: number): number {
  return (a + b) / 2;
}

export function passPair(a: number, b: number): boolean {
  return meanPair(a, b) >= 60;
}
