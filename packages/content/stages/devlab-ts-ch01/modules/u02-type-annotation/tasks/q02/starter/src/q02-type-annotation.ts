// 問題
// 次の2つの関数を書いてください。引数と戻り値には、すべて型注釈を付けること。
//
// 1. formatPrice(price, unit)
//    金額を3桁ごとにカンマで区切り、後ろに単位を付けた文字列を返す
//    例: formatPrice(1200, "円")    → "1,200円"
//        formatPrice(500, "ドル")   → "500ドル"
//    ヒント: 数値の toLocaleString("ja-JP") を使う
//
// 2. describeMember(name, age, isLeader)
//    例: describeMember("佐藤", 28, true)  → "佐藤（28歳・リーダー）"
//        describeMember("鈴木", 31, false) → "鈴木（31歳）"
//
// 追加する関数も同じファイルから export します。
// memberReceipt(name: string, age: number, isLeader: boolean, price: number): string
// 会員紹介の後に「 / 」と参加費を続けます。リーダーは500円引きで、最低0円です。先に作った2つの関数で表示します。
// 例 memberReceipt("佐藤",28,true,2500) → "佐藤（28歳・リーダー） / 2,000円"
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習 問12、問15、問20、01章Q01問15

export function formatPrice() {}

export function describeMember() {}
