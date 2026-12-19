// 問13 text を width 文字になるよう、前を fill で埋める。width を省略したら 5、fill を省略したら " "
//     例: padLeft("ab") → "   ab"
// 省略時の値は、引数に times = 2 のように書いてください。
// 必須の引数と戻り値には型注釈を付けてください。

export function padLeft(text: string, width = 5, fill = " "): string {
  return text.padStart(width, fill);
}

export function align(words: readonly string[], width = 4, fill = "."): string[] {
  return words
    .map((w) => w.trim())
    .filter((w) => w !== "")
    .map((w) => padLeft(w, width, fill));
}
