// 問題
// 投稿の保存と編集に使う型を2つ、関数を3つ書く。すべて export する。
// 投稿の中身を表す Post 型と、保存時の情報を表す Meta 型は定義済み。
//
// 1. 型 SavedPost
//   保存した投稿。投稿の中身、識別番号、作成日時を持つ
//   条件: Post と Meta を & で組み合わせる
//
// 2. 型 EditedPost
//   編集した投稿。保存した投稿の情報に更新日時を加えたもの
//   条件: SavedPost と { updatedAt: Date } を & で組み合わせる
//
// 3. savePost
//   引数: post（Post）
//   引数: id（number）
//   引数: createdAt（Date）
//   戻り値: SavedPost
//     title → post の題名
//     body → post の本文
//     id → 渡された番号
//     createdAt → 渡された作成日時
//   例:
//     post: { title: "空", body: "一" }
//     id: 1
//     createdAt: new Date(0)
//     結果: { title: "空", body: "一", id: 1, createdAt: new Date(0) }
//
// 4. editPost
//   引数: saved（SavedPost）
//   引数: body（string）※ 編集後の本文
//   引数: updatedAt（Date）※ 更新日時
//   戻り値: EditedPost
//     title → saved の題名
//     body → 渡された本文
//     id → saved の識別番号
//     createdAt → saved の作成日時
//     updatedAt → 渡された更新日時
//   条件: 元の saved は変更しない
//   例:
//     saved: { title: "空", body: "一", id: 1, createdAt: new Date(0) }
//     body: "二"
//     updatedAt: new Date(2)
//     結果: { title: "空", body: "二", id: 1, createdAt: new Date(0), updatedAt: new Date(2) }
//
// 5. saveAndEdit
//   引数: post（Post）
//   引数: meta（Meta）
//   引数: change（{ body: string; at: Date } | null）※ 編集内容。null は編集なし
//   戻り値: { ok: true; value: SavedPost | EditedPost } | { ok: false; error: string }
//     change が null → ok は true。value は保存した投稿
//     更新日時が作成日時より前 → { ok: false, error: "日時" }
//     本文の前後の空白を除くと空 → { ok: false, error: "本文" }
//     それ以外 → ok は true。value は編集した投稿
//   条件:
//     - 上から順に確かめる
//     - 保存は savePost を使う
//     - 更新日時が作成日時と同じ場合も編集できる
//     - 編集は editPost に前後の空白を除いた本文と change.at を渡す
//     - 元の投稿は変更しない
//   例:
//     post: { title: "空", body: "一" }
//     meta: { id: 1, createdAt: new Date(2) }
//     change: { body: " 二 ", at: new Date(2) }
//     結果: { ok: true, value: { title: "空", body: "二", id: 1, createdAt: new Date(2), updatedAt: new Date(2) } }
//   （図は Web の問題ページにあります）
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
