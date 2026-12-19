// 問18 型 PublicArticle を、Article から body を除いて作る。toPublicArticle(article) で PublicArticle を返す
//     例: toPublicArticle(article) → body のない Article
// 引数と戻り値に型注釈を付けます。
// プロパティを手で書き並べず、Omit で型を作ります。

export type Article = {
  id: number;
  title: string;
  body: string;
  author: string;
  publishedAt: Date;
};

export type PublicArticle = Omit<Article, "body">;

export function toPublicArticle(article: Article): PublicArticle {
  return {
    id: article.id,
    title: article.title,
    author: article.author,
    publishedAt: article.publishedAt,
  };
}

export function publicBy(articles: readonly Article[], author?: string): PublicArticle[] {
  return articles
    .filter((a) => author === undefined || a.author === author)
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
    .map((a) => toPublicArticle(a));
}
