// 問11 warn と error なら true、debug と info なら false
//     例: shouldNotify("warn") → true
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
//
// 追加する関数も同じファイルから export します。
// notifyIndices(levels: readonly LogLevel[]): number[]
// shouldNotify が true の位置（0始まり）だけを入力順で返します。
// 例　notifyIndices(["info","warn","debug","error"]) → [1,3]
// shouldNotify は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習　問4、問9、問10、04章Q01問5、04章Q03問11

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type LogLevel = "debug" | "info" | "warn" | "error";

export function shouldNotify() {}
