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

export type User = {
  readonly id: number;
  name: string;
  nickname?: string;
};

export function displayName(user: User): string {
  return user.nickname ?? user.name;
}

export function hasNickname(user: User): boolean {
  return user.nickname !== undefined;
}

export function updateProfile(user: User, changes: { name?: string; nickname?: string }): User {
  const name = changes.name === undefined ? user.name : changes.name.trim();
  if (name === "") {
    throw new Error("名前が必要です");
  }
  const nick = changes.nickname === undefined ? user.nickname : changes.nickname.trim();
  if (nick === undefined || (changes.nickname !== undefined && nick === "")) {
    return { id: user.id, name };
  }
  return { id: user.id, name, nickname: nick };
}
