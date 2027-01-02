// 問15 幅と高さから横長の図形を選んで面積を合計する
// 関数を2つ書く。どちらも export する。
// Box 型と Paper 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. orientation
//   引数: x（{ width: number; height: number }）
//   戻り値: "横長" | "縦長" | "正方形"
//     幅が高さより大きい → "横長"
//     幅が高さより小さい → "縦長"
//     幅と高さが同じ → "正方形"
//   条件: Box の奥行きは判定に使わない
//   例: orientation({ width: 210, height: 297 }) → "縦長"
//   例: orientation({ width: 1, height: 1 }) → "正方形"
//
// 2. wideArea
//   引数: items（readonly { width: number; height: number }[]）
//   戻り値: number
//     横長の図形の面積（幅×高さ）の合計。横長の図形がなければ0
//   条件:
//     - 横長かどうかは orientation で調べる
//     - 幅と高さだけの図形も、奥行きがある立体も同じように扱う
//     - 元の配列を変えない
//   例: wideArea([{ width: 5, height: 2 }, { width: 3, height: 3 }, { width: 1, height: 4 }]) → 10
//   例: wideArea([]) → 0
//   （図は Web の問題ページにあります）
//
// 復習 問5、問6、問11、01章Q07問17、02章Q05問6

export type Box = { width: number; height: number; depth: number };

export type Paper = { width: number; height: number };

export function orientation() {}
