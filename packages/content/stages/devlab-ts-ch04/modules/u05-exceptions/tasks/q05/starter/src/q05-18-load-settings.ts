// 問18 JSON.parse(text) の結果を返す。
// 読めなければ、元のエラーを cause に入れて「設定を読めません」の Error を投げる（new
// Error("設定を読めません", { cause: error })）
//     例: loadSettings("{") → Error "設定を読めません"
// 引数と戻り値に型注釈を付けます。
// JSON.parse を try-catch で囲みます。
//
// 追加する関数も同じファイルから export します。
// firstSettings(lines: readonly string[]): { index: number; data: unknown } | null
// loadSettings を使い、最初に読み取れたJSONの位置（0始まり）と値を返します。全て失敗した場合だけ null。
// 元の例外は捕まえて次に進みます。
// 例　firstSettings(["{","null","3"]) → {index:1,data:null}
// loadSettings は function で宣言し、try と catch を使います。
//
// 復習　問5、問16、問17、04章Q03問13、04章Q04問11

export function loadSettings() {}
