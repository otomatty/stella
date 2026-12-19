export function checkedArea(width: number, height: number): number {
  if (width < 0 || height < 0) {
    throw new Error("長さが負です");
  }
  return width * height;
}
