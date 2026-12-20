// 問18 型 PublicArticle を、Article から body を除いて作る。toPublicArticle(article) で PublicArticle を返す
//     例: toPublicArticle(article) → body のない Article
// 引数と戻り値に型注釈を付けます。
// プロパティを手で書き並べず、Omit で型を作ります。
//
// 追加する関数も同じファイルから export します。
// publicBy(articles: readonly Article[], author?: string): PublicArticle[]
// 任意の著者で絞り、公開日時の新しい順に並べて toPublicArticle で本文を除きます。
// 同時刻なら元の順、著者名の省略は全件です。元の配列は変えません。日時は getTime() で数値にできます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// PublicArticle（Omit）。関数は function で宣言します。
//
// 復習 問9、問11、問15、07章Q01問12、07章Q02問15、07章Q03問17

export type Article = {
  id: number;
  title: string;
  body: string;
  author: string;
  publishedAt: Date;
};

// ここに型 PublicArticle と関数 toPublicArticle を書く
