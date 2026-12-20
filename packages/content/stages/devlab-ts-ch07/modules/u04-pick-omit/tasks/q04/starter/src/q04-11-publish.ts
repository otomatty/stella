// 問11 下書き Omit<Article, "id" | "publishedAt"> に id と publishedAt を足して Article を作る
//     例: publish(draft, 1, 日時).id → 1
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// publishBatch(drafts: readonly Omit<Article, "id" | "publishedAt">[], start: number, at: Date): Article[]
// publish でまとめて公開し、start から連番を付けて返します。入力順を保ち、元は変更しません。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// publish（Omit）。関数は function で宣言します。
//
// 復習 問6、問9、問10、07章Q01問12、07章Q03問6

export type Article = {
  id: number;
  title: string;
  body: string;
  author: string;
  publishedAt: Date;
};

export function publish() {}
