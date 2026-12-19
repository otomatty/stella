// 問4 interface Figure（name: string、area(): number）と、関数 describeShape(figure: Figure) を書く。"正方形（面積 9）" の形
//     例: describeShape({ name: "正方形", area: () => 9 }) → "正方形（面積 9）"
// 型は interface で宣言してください。
// 引数と戻り値には型注釈を付けてください。
export interface Figure {
  name: string;
  area(): number;
}

export function describeShape(figure: Figure): string {
  return `${figure.name}（面積 ${figure.area()}）`;
}
