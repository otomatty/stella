// 問題
// 1. 利用者を表す型 User を定義して export してください
//    - id: 数値。後から書き換えられないように readonly にする
//    - name: 文字列
//    - nickname: 文字列。なくてもよい（オプションプロパティにする）
//
// 2. displayName(user) を書いてください
//    nickname があれば nickname を、なければ name を返す
//    例: displayName({ id: 1, name: "山田太郎", nickname: "たろう" }) → "たろう"
//        displayName({ id: 2, name: "佐藤花子" })                     → "佐藤花子"
//    ヒント: ?? 演算子を使うと短く書ける
//
// 3. hasNickname(user) を書いてください。nickname があれば true を返す
//
// 追加する関数も同じファイルから export します。
// updateProfile(user: User, changes: { name?: string; nickname?: string }): User
// id を保った新しい利用者を返します。指定がなければ元の値を残します。指定された文字列の前後の空白を除き、
// name が空なら Error、nickname が空ならプロパティ自体を省略します。入力は変えません。
// 例 updateProfile({id:0,name:"A",nickname:"B"},{name:" C "}) → {id:0,name:"C",nickname:"B"}
//
// 復習 問10、問16、問19、01章Q05問9、02章Q01問13

export type User = unknown;

export function displayName() {}

export function hasNickname() {}
