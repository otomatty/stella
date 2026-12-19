// 問3 green → yellow → red → green の順に、次の色を返す
//     例: nextSignal("yellow") → "red"
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
// nextSignal は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習　問1、問2、04章Q02問17

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Signal = "red" | "yellow" | "green";

export function nextSignal() {}
