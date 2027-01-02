// 問15 点を右に動かし、上限付きの移動にも対応する
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. moveRight
//   引数: point（{ readonly x: number; readonly y: number }）
//   戻り値: { readonly x: number; readonly y: number }
//     x → 元の x に1を足した値
//     y → 元の y
//   条件: 元の点を変えず、新しい点を返す
//   例: moveRight({ x: 1, y: 2 }) → { x: 2, y: 2 }
//
// 2. shift
//   引数: point（{ readonly x: number; readonly y: number }）※ 座標の値は0以上
//   引数: options（{ steps?: number; max?: number }）※ 移動量と x の上限。どちらも0以上
//   戻り値: { readonly x: number; readonly y: number }
//     x → 元の x に移動量を足した値。上限を超えたら上限の値
//     y → 元の y
//   条件:
//     - steps が undefined なら1、0なら0を使う
//     - max が undefined なら上限なし。0も上限に使う
//     - 元の点を変えず、座標が同じでも新しい点を返す
//   例: shift({ x: 2, y: 4 }, {}) → { x: 3, y: 4 }
//   例: shift({ x: 2, y: 4 }, { max: 0 }) → { x: 0, y: 4 }
//   （図は Web の問題ページにあります）
//
// 復習 問6、問8、問14、01章Q04問9、02章Q01問11

export function moveRight() {}
