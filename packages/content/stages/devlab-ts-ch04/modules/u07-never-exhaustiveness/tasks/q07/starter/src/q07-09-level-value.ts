// 問9 debug は 0、info は 1、warn は 2、error は 3 を返す
//     例: levelValue("warn") → 2
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
// levelValue は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習 問2、問4、04章Q02問20

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type LogLevel = "debug" | "info" | "warn" | "error";

export function levelValue() {}
