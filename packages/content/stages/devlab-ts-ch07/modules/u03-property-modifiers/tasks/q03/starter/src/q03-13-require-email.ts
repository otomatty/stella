// 問13 email を返す。なければ "email がありません" の Error を投げる
//     例: requireEmail({ name: "山田" }) → Error
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// emailReport(people: readonly Profile[], missing: (name: string) => void): string[]
// requireEmail の例外を受けて該当者の名前を missing に渡し、続けて処理します。
// 値がある人のメールだけを入力順に返します。
//
// 復習 問9、問10、問12、04章Q05問6、06章Q04問17、07章Q01問17

export type Profile = { name: string; email?: string; age?: number };

export function requireEmail() {}
