import { type SQL, sql } from "drizzle-orm";

import {
  articleGroups,
  articleProgress,
  articles,
  groupMembers,
  groups,
  profiles,
} from "../db/schema.js";

/** 未読の新着として数える、公開からの期間。 */
const NEW_ARTICLE_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * 本人 (userId) が読める公開中の記事の条件。`articles` を FROM か JOIN に含むクエリで使う。
 *
 * 公開中で、全体公開か、記事を許可したグループ (`allow_articles = 1`) のメンバーである。
 * グループの所属に無効化の列は無いので、メンバーであるかだけを見る。
 */
export function readablePublishedArticle(userId: string): SQL {
  return sql`(
    ${articles.status} = 'published' and (
      ${articles.audience} = 'app'
      or exists (
        select 1 from ${articleGroups}
        join ${groups} on ${groups.id} = ${articleGroups.groupId} and ${groups.allowArticles} = 1
        join ${groupMembers} on ${groupMembers.groupId} = ${articleGroups.groupId}
          and ${groupMembers.profileId} = ${userId}
        where ${articleGroups.articleId} = ${articles.id}
      )
    )
  )`;
}

/**
 * 未読の新着として数える条件。`readablePublishedArticle` と組み合わせて使う。
 *
 * 作者が本人でなく、まだ開いていない (`article_progress` が無いか `opened_at` が NULL)。
 * 公開日時は、本人のアカウント作成日時と 30 日前の遅いほう以降。
 */
export function newArticleFor(userId: string, now: Date): SQL {
  const since = now.getTime() - NEW_ARTICLE_WINDOW_MS;
  return sql`(
    (${articles.authorId} is null or ${articles.authorId} <> ${userId})
    and not exists (
      select 1 from ${articleProgress}
      where ${articleProgress.articleId} = ${articles.id}
        and ${articleProgress.userId} = ${userId}
        and ${articleProgress.openedAt} is not null
    )
    and ${articles.publishedAt} >= max(
      (select ${profiles.createdAt} from ${profiles} where ${profiles.id} = ${userId}),
      ${since}
    )
  )`;
}

/** 読める公開中の記事、または本人が作者の記事 (状態を問わない)。 */
export function readableOrOwn(userId: string): SQL {
  return sql`(${readablePublishedArticle(userId)} or ${articles.authorId} = ${userId})`;
}
