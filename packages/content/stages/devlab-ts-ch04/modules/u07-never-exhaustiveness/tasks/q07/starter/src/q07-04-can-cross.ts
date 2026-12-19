// 問4 green なら true、それ以外は false
//     例: canCross("green") → true
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
// canCross は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習　問1、問3、04章Q01問7

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Signal = "red" | "yellow" | "green";

export function canCross() {}
