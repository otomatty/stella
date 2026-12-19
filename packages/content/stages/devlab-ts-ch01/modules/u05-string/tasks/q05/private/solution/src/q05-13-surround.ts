// 問13 text の前後に mark を付ける
//     例: surround("注意", "**") → "**注意**"
// 戻り値には型注釈を付けてください。
// 文字列の組み立てにはテンプレートリテラルを使ってください。
export function surround(text: string, mark: string): string {
  return `${mark}${text}${mark}`;
}

export function shortTag(text: string, mark: string): string {
  const body = text.trim();
  if (body === "") {
    return "";
  }
  const short = body.length > 5 ? `${body.slice(0, 5)}…` : body;
  return surround(short, mark);
}
