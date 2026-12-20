// 問18 add は "足し算"、sub は "引き算"、mul は "掛け算" を返す
//     例: opName("add") → "足し算"
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
//
// 追加する関数も同じファイルから export します。
// operationText(value: unknown, a: number, b: number): string
// 演算名を表す値が Op でなければ Error("演算不正")。
// 絞り込んだ値で計算し、opName の結果と計算結果を「: 」でつなぎます。
// 例 operationText("mul",2,4) → "掛け算: 8"
// opName は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習 問5、問6、問16、04章Q02問3、04章Q05問3、04章Q06問1

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Op = "add" | "sub" | "mul";

export function opName() {}
