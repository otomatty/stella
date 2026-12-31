// 問題
// サバイバルTypeScriptでは、enum の代わりにユニオン型を使う。
// 型を1つ、定数を1つ、関数を2つ書き直し、関数を1つ追加する。すべて export する。
//
// 1. 型 Color
//   "red"、"green"、"blue" のいずれか。
//   条件: enum Color を取り除く
//
// 2. 定数 COLOR_HEX
//   値: { red: "#ff0000", green: "#00ff00", blue: "#0000ff" }
//   条件: 色の名前をキーにしたオブジェクトに as const を付ける
//
// 3. toHex
//   引数: color（Color）
//   戻り値: string
//     color に対応する COLOR_HEX の値
//   例: toHex("red") → "#ff0000"
//
// 4. isColor
//   引数: text（string）
//   戻り値: boolean
//     Color の色の名前と一致する → true
//     それ以外 → false
//   条件:
//     - COLOR_HEX のキーで色の名前を確かめる
//     - 大文字と小文字を区別する
//   例: isColor("Red") → false
//
// 5. palette
//   引数: texts（readonly string[]）
//   戻り値: { ok: true; colors: string[] } | { ok: false; index: number }
//     色の名前として受け付けない要素がある → 失敗。index は最初の位置（0始まり）
//     それ以外 → 成功。colors に重複のない色の値を並べる。texts が空なら []
//   条件:
//     - 入力順に、前後の空白を除いてから小文字に直し、isColor で確かめる
//     - 色の値は toHex を使い、同じ値は最初の1件を残す
//   例: palette([" Red ", "GREEN", "red"]) → { ok: true, colors: ["#ff0000", "#00ff00"] }
//
// 復習 03章Q02問2、03章Q05問12、03章Q07問17、03章Q08問20

export enum Color {
  Red = "red",
  Green = "green",
  Blue = "blue",
}

export const COLOR_HEX = {
  [Color.Red]: "#ff0000",
  [Color.Green]: "#00ff00",
  [Color.Blue]: "#0000ff",
};

export function toHex(color: Color): string {
  return COLOR_HEX[color];
}

export function isColor(text: string): boolean {
  return Object.values(Color).includes(text as Color);
}
