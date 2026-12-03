// 問19 【型ガード】x と y が数値のオブジェクトか。戻り値の型は value is { x: number; y: number }
//
// 入力: value（unknown）
// 出力: 真偽値。value が、数値の x と数値の y を持つオブジェクトなら true、そうでなければ false
// 例:
//   isPoint({ x: 1, y: 2 }) → true
//   isPoint({ x: 1 }) → false
// 条件:
//   - 戻り値の型は型述語（value is …）にする
//   - 引数に型注釈を付ける
//   - any は使わない

export function isPoint() {}
