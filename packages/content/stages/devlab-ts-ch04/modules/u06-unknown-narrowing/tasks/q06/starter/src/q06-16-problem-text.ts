// 問16 Error、文字列、HTTP ステータスのいずれかを受け取ってメッセージを返す
// Error なら message、文字列ならそのまま返します。数値は04章Q02問4の対応を使い、
// 200 は "OK"、201 は "Created"、404 は "Not Found"、500 は "Internal Server Error" とします。
// それ以外の値は "エラー" です。problemText は function で宣言し、4つの数値を switch の
// case に書き、当てはまらない値は default で処理します。
//     例: problemText(404) → "Not Found"、problemText("404") → "404"
//     例: problemText(new Error("失敗")) → "失敗"
// 引数と戻り値に型注釈を付けます。
// Error かどうかは instanceof Error で確かめます。
//
// 追加する関数も同じファイルから export します。
// errorLines(values: readonly unknown[]): string[]
// null と undefined を読み飛ばし、残りは problemText で変換します。
// 先頭に元の行番号（1始まり）と「: 」を付けます。
// 例　errorLines([null,new TypeError("型"),"入力",42]) → ["2: 型","3: 入力","4: エラー"]
//
// 復習　問5、問7、問13、04章Q02問4、04章Q05問10

export function problemText() {}
