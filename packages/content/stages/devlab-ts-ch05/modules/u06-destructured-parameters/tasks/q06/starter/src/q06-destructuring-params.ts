// 問題
// オブジェクトを受け取る関数を4つ、function で書く。すべて export し、引数と戻り値に型注釈を付ける。
// User 型は定義済み。
//
// 1. createUser
//   引数: { name, age, role }（{ name: string; age?: number; role?: "admin" | "member" }）※ age は省略すると 20、role は省略すると "member"
//   戻り値: User
//     name → 引数の名前
//     age → 分割代入で得た年齢
//     role → 分割代入で得た役割
//   条件: 引数の位置で分割代入し、省略時の値もそこに書く
//   例: createUser({ name: "山田" }) → { name: "山田", age: 20, role: "member" }
//
// 2. formatAddress
//   引数: { zip, pref, city, line }（{ zip: string; pref: string; city: string; line?: string }）※ zip は "100-0001" の形。line は省略すると ""
//   戻り値: string
//     "〒100-0001 東京都千代田区千代田1-1" の形。郵便番号の後ろに半角スペースを1つ入れる
//   条件: 引数の位置で分割代入し、省略時の値もそこに書く
//   例:
//     const address = { zip: "530-0001", pref: "大阪府", city: "大阪市" };
//     formatAddress(address) → "〒530-0001 大阪府大阪市"
//
// 3. searchQuery
//   引数: { keyword, limit, sort }（{ keyword: string; limit?: number; sort?: "new" | "popular" }）※ limit は省略すると 10、sort は省略すると "new"
//   戻り値: string
//     キーワード、件数、並び順を入れた "q=agora&limit=10&sort=new" の形
//   条件:
//     - 引数の位置で分割代入し、省略時の値もそこに書く
//     - keyword は encodeURIComponent で変換する
//   例: searchQuery({ keyword: "a b", limit: 5, sort: "popular" }) → "q=a%20b&limit=5&sort=popular"
//
// 4. memberSearch
//   引数: { name, age, role, limit }（{ name: string; age?: number; role?: "admin" | "member"; limit?: number }）※ age は省略すると 20、role は省略すると "member"、limit は省略すると 10
//   戻り値: { user: User; query: string }
//     前後の空白を除いた名前が空 → Error を投げる（メッセージは自由）
//     名前が空でない → user にユーザー情報、query に検索用の文字列を入れたオブジェクト
//   条件:
//     - 引数の位置で分割代入し、省略時の値もそこに書く
//     - 前後の空白を除いた名前と年齢、役割を createUser に渡す
//     - 同じ名前をキーワードに、件数と並び順を searchQuery に渡す
//     - 並び順は role が "admin" なら "popular"、それ以外なら "new"
//     - age と limit は 0 を指定したらそのまま使う
//   例:
//     const result = memberSearch({ name: " A B " });
//     result.user → { name: "A B", age: 20, role: "member" }
//     result.query → "q=A%20B&limit=10&sort=new"
//
// 復習 問11、問12、問19、05章Q02問16、05章Q03問18、05章Q04問12、05章Q05問4

export type User = { name: string; age: number; role: "admin" | "member" };

export function createUser() {}

export function formatAddress() {}

export function searchQuery() {}
