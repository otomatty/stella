// 問19 型 Teaser を Pick<Article, "title"> & { excerpt: string } として作る。
// toTeaser(article) の excerpt は body の先頭10文字（10文字を超えるときは「…」を付ける）
//     例: toTeaser(本文が「TypeScriptを始めよう」の記事).excerpt → "TypeScript…"
// 引数と戻り値に型注釈を付けます。
// 先頭10文字は文字列を for-of で順に取り出した10個（Unicode コードポイント）とします。
//
// 追加する関数も同じファイルから export します。
// teasers(articles: readonly Article[], accept: (summary: Pick<Article,
//   "id" | "title">) => boolean): (Teaser & Pick<Article, "id">)[]
// 判定には id と title だけを渡し、通った記事で toTeaser を使い id を添えます。
// 本文と著者名と公開日時は一覧に含めません。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// Teaser（Pick）。関数は function で宣言します。
//
// 復習　問9、問15、問16、07章Q01問17、07章Q02問13、07章Q03問12

export type Article = {
  id: number;
  title: string;
  body: string;
  author: string;
  publishedAt: Date;
};

// ここに型 Teaser と関数 toTeaser を書く
