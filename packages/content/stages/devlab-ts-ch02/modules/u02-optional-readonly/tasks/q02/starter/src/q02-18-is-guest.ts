// 問18 { name, memberId? } に memberId がなければ true（ゲスト）
//     例: isGuest({ name: "山田" }) → true
// 引数と戻り値には型注釈を付けます。
// 値が省略されたかどうかは undefined と比較して確かめます。
//
// 追加する関数も同じファイルから export します。
// access(user: { name: string; readonly memberId?: number; enabled?: boolean }): "ゲスト" | "会員" | "停止"
// 空白だけの名前か、enabled が明示的に false なら停止です。それ以外は isGuest を使います。会員番号0も有効です。
// 例 access({name:"空"}) → "ゲスト"
//
// 復習 問2、問10、問16、02章Q01問1、01章Q05問9

export function isGuest() {}
