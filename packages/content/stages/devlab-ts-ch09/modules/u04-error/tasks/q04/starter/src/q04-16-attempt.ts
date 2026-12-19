// 問16 fn() が値を返したら { ok: true, value }、例外を投げたら { ok: false, error } を返す。
// Error でないものが投げられたら、String(値) を message にした Error にする
//     例: attempt(() => 5) → { ok: true, value: 5 }
// 引数と戻り値に型注釈を付けます。
// エラーの種類は instanceof で見分けます。
//
// 追加する関数も同じファイルから export します。
// runOnce(keys: readonly string[], run: (key: string) => number): { values: Map<string, number>;
//   errors: Map<string, string> }
// キーの初出ごとに1回だけ attempt で実行し、成功値とエラーメッセージを別々に登録します。
// 失敗したキーも再実行しません。
//
// 復習　問6、問9、問15、08章Q04問4、09章Q01問7、09章Q02問5

export function attempt() {}
