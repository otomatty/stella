// 問15 型 AuthorInfo を Pick<Article, "author"> & { articleCount: number } として作り、
// authorInfo(articles, author) でその人の記事の数を返す
//     例: authorInfo(articles, "山田") → { author: "山田", articleCount: 2 }
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// authors(articles: readonly Article[], min: number): AuthorInfo[]
// 記事数が min 以上の著者について、authorInfo を著者が初めて登場した順に1人1件返します。
// 例 authors(Object.freeze([{id:1,title:"A",body:"01234567890",author:"甲",publishedAt:new Date(0)},
//   {id:2,title:"B",body:"b",author:"乙",publishedAt:new Date(20)},{id:3,title:"C",body:"1234567890",
//   author:"甲",publishedAt:new Date(0)}]),2) → [{author:"甲",articleCount:2}]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// AuthorInfo（Pick）。関数は function で宣言します。
//
// 復習 問9、問11、問12、07章Q01問11、07章Q02問13、07章Q03問10

export type Article = {
  id: number;
  title: string;
  body: string;
  author: string;
  publishedAt: Date;
};

// ここに型 AuthorInfo と関数 authorInfo を書く
