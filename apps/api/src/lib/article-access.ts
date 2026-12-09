import { type SQL, sql } from "drizzle-orm";

import { articleGroups, articles, groupMembers, groups } from "../db/schema.js";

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
