// 問15 fn() を呼んでその値を返す。fn が例外を投げたら fallback を返す
//     例: tryOr(() => JSON.parse("{"), 0) → 0
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// sumWithFallback(tasks: ReadonlyMap<string, () => number>, fallback: number): { total: number;
//   failed: string[] }
// 登録順に各処理を1回ずつ tryOr で実行します。例外のときだけキーを記録し、fallback を加算します。
// 成功値が fallback と同じこともあります。
//
// 復習 問5、問9、問13、08章Q04問2、09章Q01問8

export function tryOr() {}
