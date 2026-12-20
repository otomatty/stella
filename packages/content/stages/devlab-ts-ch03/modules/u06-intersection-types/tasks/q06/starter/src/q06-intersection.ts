// 問題
// 投稿の中身を表す型 Post と、保存したときに付く情報を表す型 Meta は定義済みです。
//
// 1. 型 SavedPost を、Post と Meta のインターセクション型として定義して export する
//
// 2. savePost(post, id, createdAt)
//    post に id と createdAt を足した SavedPost を返す
//
// 3. 型 EditedPost を、SavedPost と { updatedAt: Date } のインターセクション型として定義して export する
//
// 4. editPost(saved, body, updatedAt)
//    body を書き換え、updatedAt を足した EditedPost を返す。元の saved は変えない
//
// 追加する関数も同じファイルから export します。
// saveAndEdit(post: Post, meta: Meta, change: { body: string; at: Date } | null): { ok: true;
//   value: SavedPost | EditedPost } | { ok: false; error: string }
// savePost で保存し、編集がなければそのまま成功。編集時は先に日時が作成時より前なら「日時」、
// 次に本文の前後の空白を取って空なら「本文」の失敗です。
// ほかは editPost に整えた本文を渡して成功を返します。元の投稿は変えません。
// 例 saveAndEdit({title:"空",body:"一"},{id:1,createdAt:new Date(0)},null) → {ok:true,value:{id:1,
//   title:"空",body:"一",createdAt:new Date(0)}}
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
