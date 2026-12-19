// 問9 Article から { id, title } を取り出して返す
//     例: toSummary(article) → { id: 1, title: "はじめまして" }
// 引数と戻り値に型注釈を付けます。
// 戻り値の型に Pick<Article, "id" | "title"> を使います。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// toSummary（Pick）。関数は function で宣言します。
//
// 復習　問5、問7、07章Q02問13

export type Article = {
  id: number;
  title: string;
  body: string;
  author: string;
  publishedAt: Date;
};

export function toSummary() {}
