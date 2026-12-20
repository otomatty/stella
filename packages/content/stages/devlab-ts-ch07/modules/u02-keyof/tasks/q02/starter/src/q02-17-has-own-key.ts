// 問17 obj 自身が key を持つ場合だけ true。継承したキーは含めません（Object.hasOwn が使えます）
//     例: hasOwnKey({ a: 1 }, "a") → true
// 引数と戻り値に型注釈を付けます。
// さらに export const SETTINGS = { theme: "light", fontSize: 14, beta: false }; を宣言します。
//
// 追加する関数も同じファイルから export します。
// presentSettings(obj: object, keys: readonly (keyof typeof SETTINGS)[]): (keyof typeof SETTINGS)[]
// hasOwnKey を使い、obj 自身にある項目を指定順に1回ずつ返します。
// 値が undefined や false でも項目があれば残します。
// 例 presentSettings({beta:false,theme:undefined},["theme","fontSize","beta","theme"]) → ["theme","beta"]
//
// 復習 問3、問12、問16、05章Q09問4、07章Q01問16

export function hasOwnKey() {}
