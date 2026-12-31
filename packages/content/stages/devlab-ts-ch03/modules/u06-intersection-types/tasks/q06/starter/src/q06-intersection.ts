// 問題
//
// 投稿の中身を表す型 `Post` と、保存時に付く情報を表す型 `Meta` は定義済みです。
//
// 型を2つと関数を3つ作り、すべて同じファイルから export します。
//
// ## 1. `SavedPost`
//
// **条件**
//
// - `Post` と `Meta` のインターセクション型として定義する
//
// ## 2. `savePost`
//
// `post` に `id` と `createdAt` を足した `SavedPost` を返します。
//
// ## 3. `EditedPost`
//
// **条件**
//
// - `SavedPost` と `{ updatedAt: Date }` のインターセクション型として定義する
//
// ## 4. `editPost`
//
// `saved` の `body` を書き換え、`updatedAt` を足した `EditedPost` を返します。
//
// - 元の `saved` は変えません。
//
// ## 5. `saveAndEdit`
//
// 投稿を保存し、編集内容があれば反映した結果を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// saveAndEdit(
//   post: Post,
//   meta: Meta,
//   change: { body: string; at: Date } | null,
// ):
//   { ok: true; value: SavedPost | EditedPost }
//   | { ok: false; error: string }
// ```
//
// 1. `savePost` で保存します。
// 2. 編集内容がなければ（`change` が `null`）、`ok` を `true` にし、保存した投稿を `value` に入れて返します。
// 3. 編集日時が作成日時より前なら、`{ ok: false, error: "日時" }` を返します。
// 4. 編集後の本文の前後の空白を除きます。空になったら `{ ok: false, error: "本文" }` を返します。
// 5. `editPost` に整えた本文と編集日時を渡します。`ok` を `true` にし、編集した投稿を `value` に入れて返します。
//
// - 元の投稿は変えません。
//
// **例**
//
// ```ts
// saveAndEdit({ title: "空", body: "一" }, { id: 1, createdAt: new Date(0) }, null)
// → { ok: true, value: { id: 1, title: "空", body: "一", createdAt: new Date(0) } }
// ```
//
// ```ts
// saveAndEdit(
//   { title: "空", body: "一" },
//   { id: 1, createdAt: new Date(2) },
//   { body: " 二 ", at: new Date(2) },
// )
// → {
//   ok: true,
//   value: { id: 1, title: "空", body: "二", createdAt: new Date(2), updatedAt: new Date(2) },
// }
// ```
//
// 復習 問4、問11、問16、03章Q03問11、03章Q04問16、03章Q05問12

export type Post = {
  title: string;
  body: string;
};

export type Meta = {
  id: number;
  createdAt: Date;
};

export type SavedPost = unknown;

export type EditedPost = unknown;

export function savePost() {}

export function editPost() {}
