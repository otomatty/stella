// 問16 英小文字1文字が a、e、i、o、u なら "母音"、それ以外は "子音"
//     例: letterKind("e") → "母音"
// 引数と戻り値に型注釈を付けます。
// switch 文で分けます。
// 同じ処理になる case は続けて並べます。
// どの case にも当てはまらない値は default で扱います。
export function letterKind(char: string): "母音" | "子音" {
  switch (char) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
      return "母音";
    default:
      return "子音";
  }
}

export function letters(text: string): { vowels: number; consonants: number } {
  let vowels = 0;
  let consonants = 0;
  for (const c of text.toLowerCase()) {
    if (c >= "a" && c <= "z") {
      if (letterKind(c) === "母音") {
        vowels++;
      } else {
        consonants++;
      }
    }
  }
  return { vowels, consonants };
}
