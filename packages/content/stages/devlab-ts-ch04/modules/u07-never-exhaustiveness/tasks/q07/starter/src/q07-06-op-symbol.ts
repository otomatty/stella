// 問6 add は "+"、sub は "-"、mul は "×" を返す
//     例: opSymbol("sub") → "-"
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
//
// 追加する関数も同じファイルから export します。
// formula(a: number, op: Op, b: number): string
// opSymbol を表示に使い、演算の結果も「式 = 結果」の形で示します。演算も switch と assertNever で分けます。
// 例　formula(1,"add",2) → "1 + 2 = 3"
// opSymbol は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習　問2、問5、04章Q02問3、04章Q03問9

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Op = "add" | "sub" | "mul";

export function opSymbol() {}
