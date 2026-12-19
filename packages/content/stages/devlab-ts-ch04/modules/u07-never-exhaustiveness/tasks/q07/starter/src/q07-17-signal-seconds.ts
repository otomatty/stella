// 問17 信号の長さ（秒）を返す。green は 30、yellow は 3、red は 27
//     例: signalSeconds("yellow") → 3
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
//
// 追加する関数も同じファイルから export します。
// signalLimit(signals: readonly Signal[], seconds: number): number
// signalSeconds の時間を先頭から足して、合計が seconds を超える直前までの個数を返します。
// 上限に一致すれば含め、最初に超えたら後続は数えません。
// 例　signalLimit(["green","yellow","red"],33) → 2
// signalSeconds は function で宣言し、switch の default で判定対象の変数をそのまま assertNever
// に渡してください。
//
// 復習　問7、問9、問15、04章Q01問16、04章Q03問15、04章Q04問11

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Signal = "red" | "yellow" | "green";

export function signalSeconds() {}
