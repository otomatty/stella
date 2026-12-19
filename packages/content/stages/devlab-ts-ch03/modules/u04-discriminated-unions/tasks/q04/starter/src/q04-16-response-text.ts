// 問16 型 ApiResponse（{ ok: true; data: string } か { ok: false; status: number }）を定義して export
// し、responseText(response: ApiResponse) を書く。成功なら data、失敗なら「エラー 404」
//     例: responseText({ ok: false, status: 404 }) → "エラー 404"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、判別可能なユニオン型を定義する。
//
// 追加する関数も同じファイルから export します。
// readResponse(log: readonly ApiResponse[]): string | null
// 最初に成功した応答を responseText で表示します。成功がなければ最後の失敗を表示し、空なら null。
// 空文字の成功も有効です。
// 例　readResponse([{ok:false,status:500},{ok:true,data:""},{ok:true,data:"後"}]) → ""
//
// 復習　問9、問10、問11、03章Q02問17、03章Q03問12
// ここに型 ApiResponse と関数 responseText を書く
