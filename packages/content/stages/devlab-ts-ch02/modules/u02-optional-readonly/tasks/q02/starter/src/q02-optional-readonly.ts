// 問題
// 利用者の型を作り、表示名を調べたり更新したりする。
// 型を1つ、関数を3つ書く。すべて export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. 型 User
//   id（number）。readonly にする
//   name（string）
//   nickname（string）。省略できる
//
// 2. displayName
//   引数: user（User）
//   戻り値: string
//     nickname が文字列（空の文字列も含む） → nickname
//     nickname が undefined → name
//   補足: ?? が使える
//   例: displayName({ id: 1, name: "山田太郎", nickname: "たろう" }) → "たろう"
//   例: displayName({ id: 1, name: "空", nickname: "" }) → ""
//
// 3. hasNickname
//   引数: user（User）
//   戻り値: boolean
//     nickname が文字列（空の文字列も含む） → true
//     nickname が undefined → false
//   例: hasNickname({ id: 1, name: "山田太郎", nickname: "たろう" }) → true
//   例: hasNickname({ id: 2, name: "佐藤花子" }) → false
//
// 4. updateProfile
//   引数: user（User）
//   引数: changes（{ name?: string; nickname?: string }）※ 名前と愛称の変更の指定
//   戻り値: User
//     id → 元の id
//     name → 指定があればその値、なければ元の値
//     nickname → 指定があればその値、なければ元の値
//   条件:
//     - 指定された文字列の前後の空白を除く
//     - 更新後の name が空の文字列なら Error を投げる（メッセージは自由）
//     - 愛称の指定がなく元の nickname が undefined なら、nickname を省く
//     - 指定した愛称が空になった場合も nickname を省く
//     - 入力を変えず、指定がなくても新しい利用者を返す
//   例:
//     user: { id: 0, name: "A", nickname: "B" }
//     changes: { name: " C " }
//     結果: { id: 0, name: "C", nickname: "B" }
//   例: updateProfile({ id: 1, name: "空" }, { name: " " }) → Error を投げる
//   （図は Web の問題ページにあります）
//
// 復習 問10、問16、問19、01章Q05問9、02章Q01問13

export type User = unknown;

export function displayName() {}

export function hasNickname() {}
