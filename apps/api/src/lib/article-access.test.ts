import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { getDb, type Db } from "../db/client.js";
import { articles } from "../db/schema.js";
import type { Env } from "../env.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { readablePublishedArticle } from "./article-access.js";

describe("読める公開中の記事", () => {
  let database: ReturnType<typeof sqliteD1>;
  let db: Db;

  beforeEach(() => {
    database = sqliteD1();
    database.sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, role, created_at) VALUES
        ('member', 'ses', 'メンバー', 'student', 1),
        ('hidden', 'ses', '隠したメンバー', 'student', 1),
        ('closed-member', 'ses', 'オフのグループ', 'student', 1),
        ('outsider', 'ses', '無所属', 'student', 1);
      INSERT INTO groups (id, name, allow_articles, created_at, updated_at) VALUES
        ('open', '記事を許可', 1, 1, 1),
        ('closed', '記事を不許可', 0, 1, 1);
      INSERT INTO group_members (group_id, profile_id, joined_at, hidden) VALUES
        ('open', 'member', 1, 0),
        ('open', 'hidden', 1, 1),
        ('closed', 'closed-member', 1, 0);
      INSERT INTO articles (
        id, package_id, title, summary, key_points, body, tags, questions,
        content_hash, status, audience, created_at, updated_at
      ) VALUES
        ('app-pub', 'pkg-app', '題', '要約', '[]', '本文', '[]', '[]', 'h', 'published', 'app', 1, 1),
        ('app-draft', 'pkg-draft', '題', '要約', '[]', '本文', '[]', '[]', 'h', 'draft', 'app', 1, 1),
        ('app-withdrawn', 'pkg-withdrawn', '題', '要約', '[]', '本文', '[]', '[]', 'h', 'withdrawn', 'app', 1, 1),
        ('open-pub', 'pkg-open', '題', '要約', '[]', '本文', '[]', '[]', 'h', 'published', 'groups', 1, 1),
        ('closed-pub', 'pkg-closed', '題', '要約', '[]', '本文', '[]', '[]', 'h', 'published', 'groups', 1, 1),
        ('both-pub', 'pkg-both', '題', '要約', '[]', '本文', '[]', '[]', 'h', 'published', 'groups', 1, 1),
        ('empty-pub', 'pkg-empty', '題', '要約', '[]', '本文', '[]', '[]', 'h', 'published', 'groups', 1, 1);
      INSERT INTO article_groups (article_id, group_id) VALUES
        ('open-pub', 'open'),
        ('closed-pub', 'closed'),
        ('both-pub', 'open'),
        ('both-pub', 'closed');
    `);
    db = getDb({ DB: database.binding } as Env);
  });

  afterEach(() => database.sqlite.close());

  async function visible(userId: string) {
    const rows = await db
      .select({ id: articles.id })
      .from(articles)
      .where(readablePublishedArticle(userId));
    return rows.map((row) => row.id).sort();
  }

  it("全体の記事は誰でも読め、グループの記事は許可されたグループのメンバーだけが読める", async () => {
    const publishedForMember = ["app-pub", "both-pub", "open-pub"];
    expect(await visible("member")).toEqual(publishedForMember);
    expect(await visible("hidden")).toEqual(publishedForMember);
    expect(await visible("closed-member")).toEqual(["app-pub"]);
    expect(await visible("outsider")).toEqual(["app-pub"]);
  });
});
