// 問12 Article の配列を Pick<Article, "id" | "title"> の配列にする
//     例: summaries(articles) → [{ id, title }, …]
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// summaries（Pick）。関数は function で宣言します。
//
// 復習 問5、問9、問11、07章Q01問13、07章Q02問13

export type Article = {
  id: number;
  title: string;
  body: string;
  author: string;
  publishedAt: Date;
};

export function summaries() {}
