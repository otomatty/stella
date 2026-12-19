// 問6 URL として読めれば true（new URL(text) を try-catch で囲む）
//     例: isValidUrl("https://example.com") → true
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// selectUrl(text: string, fallback: string): { ok: true; url: string } | { ok: false }
// 前後の空白を取り、isValidUrl で確認します。text が使えればその文字列、使えなければ fallback を試し、
// 選んだ文字列と ok: true を返します。どちらも使えなければ { ok: false } です。
// 例　selectUrl(" https://a.example ","https://b.example") → {ok:true,url:"https://a.example"}
// isValidUrl は function で宣言し、try と catch を使います。
//
// 復習　問3、問5、03章Q05問8

export function isValidUrl() {}
