// 問題
//
// プロフィールを表す型 `Profile` は定義済みです。関数を5つ作り、どれも同じファイルから export します。
//
// - `bio` は、書いていない人もいます。
// - `company` は、会社に所属していない人では `null` になります。
//
// **1〜4の条件**
//
// - 引数と戻り値に型注釈を付ける
//
// ## 1. `bioLength(profile)`
//
// `bio` の文字数を返します。`bio` がなければ `0` を返します。
//
// - オプショナルチェーン（`?.`）と `??` を使ってください。
//
// ## 2. `departmentOf(profile)`
//
// 部署名を返します。会社に所属していないか、部署がなければ `"未設定"` を返します。
//
// ## 3. `companyLabel(profile)`
//
// | 会社 | 部署 | 返す値 |
// | --- | --- | --- |
// | ある | ある | `"会社名（部署名）"` |
// | ある | ない | `"会社名"` |
// | ない | — | `"フリー"` |
//
// ## 4. `findEmail(emails, name)`
//
// 名前からメールアドレスを探して返します。見つからなければ `null` を返します（`undefined` ではありません）。
//
// - `emails` の型は `{ [name: string]: string }`、戻り値の型は `string | null` です。
//
// ## 5. `profileRows`
//
// 利用者ごとに、表示する文字列と、登録が済んでいるかをまとめて返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// profileRows(
//   profiles: readonly Profile[],
//   emails: { [name: string]: string },
// ): { label: string; complete: boolean }[]
// ```
//
// | 返す値 | 入れるもの |
// | --- | --- |
// | `label` | 名前・`companyLabel`・`departmentOf` を「 / 」でつないだ文字列 |
// | `complete` | `bioLength` が0より大きく、`findEmail` が `null` でなければ `true` |
//
// - 空の文字列のメールアドレスは、登録済みとして扱います。
//
// **例**
//
// ```ts
// profileRows(
//   [
//     { name: "空", company: null },
//     { name: "月", bio: "A", company: { name: "星", department: "開発" } },
//   ],
//   { 月: "" },
// )
// → [
//   { label: "空 / フリー / 未設定", complete: false },
//   { label: "月 / 星（開発） / 開発", complete: true },
// ]
// ```
//
// ## 説明すること
//
// 答えは、この下に `//` のコメントで書いてください。
//
// - このコードで、`undefined`（`bio` がない）と `null`（`company` がない）は、それぞれ何を表しているか
//
// 復習 問11、問18、問20、02章Q08問1、03章Q01問7、03章Q02問17

export type Profile = {
  name: string;
  bio?: string;
  company: { name: string; department?: string } | null;
};

export function bioLength() {}

export function departmentOf() {}

export function companyLabel() {}

export function findEmail() {}
