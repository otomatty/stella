// 問19 型 Teaser を Pick<Article, "title"> & { excerpt: string } として作る。toTeaser(article) の excerpt は body の先頭10文字（10文字を超えるときは「…」を付ける）
//     例: toTeaser(本文が「TypeScriptを始めよう」の記事).excerpt → "TypeScript…"
// 引数と戻り値に型注釈を付けます。

export type Article = {
  id: number;
  title: string;
  body: string;
  author: string;
  publishedAt: Date;
};

export type Teaser = Pick<Article, "title"> & { excerpt: string };

export function toTeaser(article: Article): Teaser {
  const excerpt =
    Array.from(article.body).length > 10
      ? `${Array.from(article.body).slice(0, 10).join("")}…`
      : article.body;
  return { title: article.title, excerpt };
}

export function teasers(
  articles: readonly Article[],
  accept: (summary: Pick<Article, "id" | "title">) => boolean,
): (Teaser & Pick<Article, "id">)[] {
  const out: (Teaser & Pick<Article, "id">)[] = [];
  for (const a of articles) {
    if (accept({ id: a.id, title: a.title })) {
      out.push({ ...toTeaser(a), id: a.id });
    }
  }
  return out;
}
