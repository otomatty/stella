// 問10 catch で受け取った値から、メッセージを返す。Error なら message、それ以外は String(error)
//     例: messageOf(new Error("失敗")) → "失敗"
// 引数と戻り値に型注釈を付けます。
// instanceof Error で Error かどうかを確かめます。
//
// 追加する関数も同じファイルから export します。
// errorLines(errors: readonly unknown[]): string[]
// 各項目を messageOf で文字列にします。
// 空の文を除き、元の位置を1から数えた番号と文を半角スペースでつないでください。
// 例　errorLines([new Error("停止"),"",0]) → ["1 停止","3 0"]
//
// 復習　問1、問4、03章Q04問9、03章Q05問14

export function messageOf() {}
