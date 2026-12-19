// 問16 【アサーション】User の形でなければ "User ではありません" の Error を投げる。
// 戻り値の型は asserts value is User
//     例: assertUser({}) → Error
// ファイル内に定義済みの User 型を使ってください。
//
// 追加する関数も同じファイルから export します。
// adultLabel(value: unknown, min?: number): string | null
// assertUser で不正な入力なら Error。年齢が下限（省略は18）未満なら null、
// ほかは名前の前後の空白を取って年齢を表示します。
// 例　adultLabel({name:" 空 ",age:18}) → "空（18歳）"
//
// 復習　問7、問14、問15、05章Q01問17、05章Q02問16、05章Q03問19

export type User = { name: string; age: number };

export function assertUser() {}
