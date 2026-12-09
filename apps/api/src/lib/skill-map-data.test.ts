import { describe, expect, it, vi } from "vitest";
import { drizzle } from "drizzle-orm/d1";

import { evaluateSkillMap } from "@stella/shared/skill-map/evaluate";
import { filterIslandStages } from "@stella/shared/skill-map/islands";
import { computeXp, XP_PER_LESSON } from "@stella/shared/skill-map/xp";
import { studyDateStartMs } from "@stella/shared/study/activity";

import { getDb } from "../db/client.js";
import {
  lessonProgress,
  lessons,
  profiles,
  sections,
  stages,
  taskProblemResults,
  tasks,
  tenants,
} from "../db/schema.js";
import type { Db } from "../db/client.js";
import type { Env } from "../env.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import type { Caller } from "./authz.js";
import { D1_MAX_BOUND_PARAMS } from "./enrollment-bulk.js";
import { dropOrphanGrantedStages, filterStagesByAudience } from "./stage-audience.js";
import {
  INVALID_PREREQUISITE_SENTINEL,
  isDevMode,
  loadFocusCompletions,
  loadSkillProfileCounts,
  loadSkillProfileCountsByUser,
  isUsableFocus,
  loadClearedStageIds,
  loadClearedStageIdsByUser,
  loadEnrolledStageIds,
  loadStaffSkillMapRows,
  parsePrerequisites,
  pickActiveStageId,
  selectableActiveStages,
  shouldRevealDevMap,
  wantsDevReveal,
} from "./skill-map-data.js";

const id_ = (slug: string) => `id-${slug}`;

/** テスト出力を汚さずに、ログに残っていることだけ確かめる。 */
function withSilencedError<T>(fn: () => T): { value: T; logged: boolean } {
  const spy = vi.spyOn(console, "error").mockImplementation(() => {
    // 握り潰す。
  });
  try {
    return { value: fn(), logged: spy.mock.calls.length > 0 };
  } finally {
    spy.mockRestore();
  }
}

describe("parsePrerequisites", () => {
  it("JSON 配列文字列を slug 配列にする", () => {
    expect(parsePrerequisites('["a-basics","b-basics"]')).toEqual(["a-basics", "b-basics"]);
  });

  it("null / 空文字は前提なし", () => {
    expect(parsePrerequisites(null)).toEqual([]);
    expect(parsePrerequisites("")).toEqual([]);
    expect(parsePrerequisites("[]")).toEqual([]);
  });

  it("文字列以外の要素は落とす", () => {
    expect(parsePrerequisites('["a-basics",null,3,"  "]')).toEqual(["a-basics"]);
  });

  it("壊れた JSON は「前提なし」ではなく番兵にして locked 側へ倒す", () => {
    // 前提はハードロックなので、読めない行を「前提なし」と解釈すると全員に開いてしまう。
    // 開きすぎより閉じすぎ (誰も進めないので気付く)。
    const { value, logged } = withSilencedError(() => parsePrerequisites("not json"));
    expect(value).toEqual([INVALID_PREREQUISITE_SENTINEL]);
    // 手で直す合図としてログには残す。
    expect(logged).toBe(true);
  });

  it("配列でない JSON も番兵にする", () => {
    const { value } = withSilencedError(() => parsePrerequisites('{"a":1}'));
    expect(value).toEqual([INVALID_PREREQUISITE_SENTINEL]);
  });
});

describe("開発モードの判定 (isDevMode)", () => {
  it("'1' / 'true' だけを開発モードとみなす", () => {
    expect(isDevMode({ DEV_MODE: "1" })).toBe(true);
    expect(isDevMode({ DEV_MODE: "true" })).toBe(true);
  });

  it("未設定・空文字・その他の値は本番挙動 (島の表示条件を適用)", () => {
    // 本番に紛れ込んでも「明示的に 1/true」以外は無効 — 閉じすぎ側に倒す。
    expect(isDevMode({})).toBe(false);
    expect(isDevMode({ DEV_MODE: "" })).toBe(false);
    expect(isDevMode({ DEV_MODE: "0" })).toBe(false);
    expect(isDevMode({ DEV_MODE: "yes" })).toBe(false);
  });
});

describe("開発者表示を出すか (shouldRevealDevMap)", () => {
  const on = { DEV_MODE: "1" };

  it("本番 (env オフ) ではヘッダが 1 でも出さない", () => {
    // FAB を付けてもサーバが拒否すれば本番の霧 / 島は漏れない。
    expect(shouldRevealDevMap({}, "1")).toBe(false);
    expect(shouldRevealDevMap({ DEV_MODE: "0" }, "1")).toBe(false);
  });

  it("env オン + ヘッダ 1/true / 未指定は出す (未指定は互換: 以前は env だけで出していた)", () => {
    expect(shouldRevealDevMap(on, "1")).toBe(true);
    expect(shouldRevealDevMap(on, "true")).toBe(true);
    expect(shouldRevealDevMap(on, undefined)).toBe(true);
    expect(shouldRevealDevMap(on, "")).toBe(true);
  });

  it("env オンでもヘッダ 0/false なら出さない (FAB オフ)", () => {
    expect(shouldRevealDevMap(on, "0")).toBe(false);
    expect(shouldRevealDevMap(on, "false")).toBe(false);
  });

  it("旧ヘッダは新ヘッダが無いときだけ読む", () => {
    const request = (headers: Record<string, string>) => ({
      env: on,
      req: { header: (name: string) => headers[name] },
    });
    expect(wantsDevReveal(request({ "X-Falcon-Dev-Mode": "1" }))).toBe(true);
    expect(wantsDevReveal(request({ "X-Stella-Dev-Mode": "0", "X-Falcon-Dev-Mode": "1" }))).toBe(
      false,
    );
  });
});

describe("壊れた prerequisites の行き先", () => {
  it("番兵はどのステージにも解決せず、その星は locked のまま残る", () => {
    const stages = [
      { id: "id-a", slug: "a", title: "a のステージ", prerequisites: [], category: "" },
      {
        id: "id-broken",
        slug: "broken",
        title: "broken のステージ",
        prerequisites: parsePrerequisites("["),
        category: "",
      },
    ];
    const { value: r } = withSilencedError(() =>
      evaluateSkillMap({ stages, clearedStageIds: new Set(["id-a"]) }),
    );
    expect(r.states.get(id_("broken"))).toBe("locked");
    // 解放条件にも番兵の文字列は出さない (評価器が未知 slug を伏せる)。
    const labels = (r.lockReasons.get(id_("broken")) ?? []).map((reason) => reason.label);
    expect(labels).toEqual(["非公開の教材"]);
    expect(labels.join()).not.toContain(INVALID_PREREQUISITE_SENTINEL);
  });
});

/**
 * 受講登録の絞り込み — 「どの行を enrolled と数えるか」は道の見え方とフォーカス /
 * キューの受け入れを直接決めるので、SQL の形として固定しておく。
 *
 * D1 は差し替えず、発行された SQL とバインド値を記録するだけのドライバを噛ませる
 * (`lesson-progress-write.test.ts` と同じ流儀)。行を返さないので戻り値は空だが、
 * 見たいのは **どの行が候補から外れるか** = where 句そのもの。
 */
interface RecordedQuery {
  sql: string;
  params: unknown[];
}

function recordingDb(): { db: Db; last: () => RecordedQuery; all: () => RecordedQuery[] } {
  const queries: RecordedQuery[] = [];
  const driver = {
    prepare: (sql: string) => {
      const entry: RecordedQuery = { sql, params: [] };
      queries.push(entry);
      const stmt = {
        bind: (...params: unknown[]) => {
          entry.params = params;
          return stmt;
        },
        all: async () => ({ results: [], success: true, meta: {} }),
        run: async () => ({ results: [], success: true, meta: {} }),
        first: async () => null,
        raw: async () => [],
      };
      return stmt;
    },
    batch: async () => [],
    exec: async () => ({}),
    dump: async () => "",
  };
  return {
    db: drizzle(driver as never) as unknown as Db,
    last: () => {
      const q = queries.at(-1);
      if (!q) throw new Error("SQL が 1 つも発行されていません");
      return q;
    },
    all: () => queries,
  };
}

const CALLER: Caller = {
  id: "seed-learner",
  role: "student",
  name: "受講者",
  email: null,
};

describe("loadStaffSkillMapRows", () => {
  it("status で絞らず、割当件数と受講件数を数える", async () => {
    const { db, all } = recordingDb();
    await loadStaffSkillMapRows(db);
    const queries = all();
    const stageQuery = queries.find((query) => query.sql.includes('from "stages"'));
    expect(stageQuery).toBeDefined();
    expect(stageQuery?.sql.toLowerCase()).not.toContain("where");
    expect(stageQuery?.sql).toContain('"status"');
    const grantQuery = queries.find((query) => query.sql.includes('from "effective_stage_grants"'));
    expect(grantQuery?.sql).toContain('count(distinct "profile_id")');
    expect(grantQuery?.sql).toContain('group by "effective_stage_grants"."stage_id"');
    expect(queries.some((query) => query.sql.includes('"enrollments"'))).toBe(true);
  });
});

describe("受講登録の絞り込み (loadEnrolledStageIds)", () => {
  it("読める登録 (active / completed) だけを数える — expired は enrolled 扱いにしない", async () => {
    const { db, last } = recordingDb();
    await loadEnrolledStageIds(db, CALLER);
    const q = last();
    expect(q.sql).toContain('"status" in (?, ?)');
    expect(q.params).toContain("active");
    expect(q.params).toContain("completed");
    // 期限切れの割当は「今すぐ始められる星」ではない (開くと 404 になる)。
    expect(q.params).not.toContain("expired");
  });
});

describe("「進行中」に据えてよい星か (selectableActiveStages)", () => {
  /** 一本道 a → b → c → d。クリア無しなら a が起点で、c は 2 歩・d は 3 歩。 */
  const line = ["a", "b", "c", "d"].map((slug, i) => ({
    id: id_(slug),
    slug,
    title: `${slug} のステージ`,
    category: "基礎",
    prerequisites: i === 0 ? [] : [String(["a", "b", "c", "d"][i - 1])],
  }));

  const selectable = () => selectableActiveStages(line, new Set(), new Set());

  it("手が届く星 (0〜1 歩) は据えてよい", () => {
    const isSelectable = selectable();
    expect(isSelectable(id_("a"))).toBe(true); // unlocked = 起点
    expect(isSelectable(id_("b"))).toBe(true); // 1 歩
  });

  it("霧より先の星は据えない (保存済みフォーカスの迂回を塞ぐ)", () => {
    // 視界の段を変える前は 2 歩先もフォーカスに保存できた。その行が残っていても、
    // 読み出し側で `full` へ昇格させない (書き込み側は今この星を 400 で断る)。
    const isSelectable = selectable();
    expect(isSelectable(id_("c"))).toBe(false); // 2 歩 = 霧
    expect(isSelectable(id_("d"))).toBe(false); // 3 歩 = 線だけ
  });

  it("知らない星も据えない", () => {
    expect(selectable()("id-does-not-exist")).toBe(false);
  });

  it("続きの候補は同じ地図で視界と解放状態を確かめる", () => {
    const isSelectable = selectable();
    expect(isSelectable(id_("a"), "unlocked")).toBe(true);
    expect(isSelectable(id_("b"), "unlocked")).toBe(false); // full でも locked
    expect(isSelectable(id_("c"), "locked")).toBe(false); // 状態が合っても視界の外
    expect(isSelectable(id_("b"))).toBe(true);
  });

  it("解放記録で開いた星は据えてよい (前提が未充足でも起点)", () => {
    const isSelectable = selectableActiveStages(line, new Set(), new Set([id_("d")]));
    expect(isSelectable(id_("d"))).toBe(true);
    // その隣 (c) も 1 歩に上がるので据えられる。
    expect(isSelectable(id_("c"))).toBe(true);
  });
});

describe("進捗から「進行中」を導く (pickActiveStageId)", () => {
  const always = () => true;

  it("進捗の新しい順に、最初の据えてよい星を採る", () => {
    expect(pickActiveStageId(["a", "b"], new Set(), always)).toBe("a");
  });

  it("クリア済みで打ち切らず、次の候補まで見る", () => {
    expect(pickActiveStageId(["done", "a"], new Set(["done"]), always)).toBe("a");
  });

  it("視界の外の候補でも打ち切らない (据えてよい古い星を落とさない)", () => {
    // 前提が変わって遠のいた星が先頭に来ても、その後ろの星でホームの「続きから」を保つ。
    const isSelectable = (id: string) => id !== "far";
    expect(pickActiveStageId(["far", "a"], new Set(), isSelectable)).toBe("a");
  });

  it("どれも据えられなければ進行中なし", () => {
    expect(pickActiveStageId(["far"], new Set(), () => false)).toBeUndefined();
    expect(pickActiveStageId([], new Set(), always)).toBeUndefined();
  });
});

describe("Salesforce案件の島", () => {
  it("割り当てが無いと星が残らない", () => {
    // loadSkillMapSource と同じ順。島に granted のステージしかなければ、割り当てが無い受講者には島ごと出ない。
    const rows = [
      {
        id: "id-dev-env-basics",
        slug: "dev-env-basics",
        audience: "catalog",
        prerequisites: null,
        parent: null,
        category: "基礎",
      },
      {
        id: "id-salesforce-dev-basics",
        slug: "salesforce-dev-basics",
        audience: "granted",
        prerequisites: JSON.stringify(["dev-env-basics"]),
        parent: "dev-env-basics",
        category: "Salesforce案件",
      },
    ];
    const slugs = (granted: Set<string>) =>
      dropOrphanGrantedStages(
        filterIslandStages(filterStagesByAudience(rows, granted), new Set(["id-dev-env-basics"])),
      ).map((row) => row.slug);
    expect(slugs(new Set())).toEqual(["dev-env-basics"]);
    expect(slugs(new Set(["id-salesforce-dev-basics"])).sort()).toEqual([
      "dev-env-basics",
      "salesforce-dev-basics",
    ]);
  });
});

describe("保存済みフォーカスを採ってよいか (isUsableFocus)", () => {
  const cleared = new Set(["stage-cleared"]);
  const enrolled = new Set(["stage-active", "stage-cleared"]);

  it("読める登録があり、まだクリアしていない星なら採る", () => {
    expect(isUsableFocus("stage-active", cleared, enrolled)).toBe(true);
  });

  it("未設定は採らない (導出に落とす)", () => {
    expect(isUsableFocus(undefined, cleared, enrolled)).toBe(false);
  });

  it("クリア済みの星は採らない (「続きから」が古い星を指し続けないように)", () => {
    expect(isUsableFocus("stage-cleared", cleared, enrolled)).toBe(false);
  });

  it("読める登録が無くなった星は採らない (期限切れ / 解除のあと)", () => {
    expect(isUsableFocus("stage-active", cleared, new Set())).toBe(false);
  });
});

describe("クリア判定 (loadClearedStageIds / loadClearedStageIdsByUser)", () => {
  it("受講者をまとめて引き、完了した登録と取り消されていない修了証だけを条件にする", async () => {
    const { db, all } = recordingDb();
    const cleared = await loadClearedStageIdsByUser(db, ["user-a", "user-b"]);
    expect(cleared.get("user-a")).toEqual(new Set());
    expect(cleared.get("user-b")).toEqual(new Set());
    const queries = all();
    expect(queries).toHaveLength(2);
    const enrollment = queries.find((query) => query.sql.includes('"enrollments"'));
    const certificate = queries.find((query) => query.sql.includes('"certificates"'));
    expect(enrollment?.sql).toContain('"user_id" in (select value from json_each(?))');
    expect(enrollment?.sql).toContain('"status" = ?');
    const userIds = JSON.stringify(["user-a", "user-b"]);
    expect(enrollment?.params).toEqual([userIds, "completed"]);
    expect(certificate?.sql).toContain('"user_id" in (select value from json_each(?))');
    expect(certificate?.sql).toContain('"revoked" = ?');
    expect(certificate?.params).toEqual([userIds, 0]);
  });

  it("1 人のクリア判定はまとめて引く関数と同じ SQL になる", async () => {
    const single = recordingDb();
    await loadClearedStageIds(single.db, CALLER);
    const many = recordingDb();
    await loadClearedStageIdsByUser(many.db, [CALLER.id]);
    expect(single.all().map((query) => query.sql)).toEqual(many.all().map((query) => query.sql));
    expect(single.all().map((query) => query.params)).toEqual(
      many.all().map((query) => query.params),
    );
  });

  it("受講者が空なら問い合わせない", async () => {
    const { db, all } = recordingDb();
    await expect(loadClearedStageIdsByUser(db, [])).resolves.toEqual(new Map());
    expect(all()).toEqual([]);
  });

  it("バインド上限を超える人数でも問い合わせを分け、全員のクリアが揃う", async () => {
    const ids = Array.from({ length: 250 }, (_, i) => `user-${i}`);
    const { db, all } = clearedRowsDb();
    const cleared = await loadClearedStageIdsByUser(db, ids);

    expect(cleared.size).toBe(ids.length);
    for (const id of ids) {
      expect(cleared.get(id)).toEqual(new Set([`enrolled-${id}`, `certified-${id}`]));
    }

    const queries = all();
    const enrollments = queries.filter((query) => query.sql.includes('"enrollments"'));
    const certificates = queries.filter((query) => query.sql.includes('"certificates"'));
    expect(enrollments.length).toBeGreaterThan(1);
    expect(certificates.length).toBeGreaterThan(1);
    for (const query of queries) {
      expect(query.params.length).toBeLessThanOrEqual(D1_MAX_BOUND_PARAMS);
    }
    for (const query of enrollments) {
      expect(query.sql).toContain('"status" = ?');
      expect(query.params.at(-1)).toBe("completed");
    }
    for (const query of certificates) {
      expect(query.sql).toContain('"revoked" = ?');
    }
  });
});

/**
 * クリア判定の SELECT に、束縛した受講者ごとの行を返す。
 * D1 の `raw()` は select の列順 (user_id, stage_id) の配列。
 * 最初のバインドに受講者 id の JSON 配列が入る。
 */
function clearedRowsDb(): { db: Db; all: () => RecordedQuery[] } {
  const queries: RecordedQuery[] = [];
  const driver = {
    prepare: (sql: string) => {
      const entry: RecordedQuery = { sql, params: [] as unknown[] };
      queries.push(entry);
      const stmt = {
        bind: (...params: unknown[]) => {
          entry.params = params;
          return stmt;
        },
        all: async () => ({ results: [], success: true, meta: {} }),
        run: async () => ({ results: [], success: true, meta: {} }),
        first: async () => null,
        raw: async () => {
          const kind = sql.includes('"certificates"') ? "certified" : "enrolled";
          const userIds = JSON.parse(String(entry.params[0])) as string[];
          return userIds.map((userId) => [userId, `${kind}-${userId}`]);
        },
      };
      return stmt;
    },
    batch: async () => [],
    exec: async () => ({}),
    dump: async () => "",
  };
  return {
    db: drizzle(driver as never) as unknown as Db,
    all: () => queries,
  };
}

describe("スキルプロフィールの本・記事の合格 (実 SQLite)", () => {
  it("合格した章・記事を数え、全章に合格した本だけを読了にする。本の利用設定は見ない", async () => {
    const fixture = sqliteD1();
    const db = getDb({ DB: fixture.binding } as Env);
    try {
      fixture.sqlite.exec(`
        INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'テスト', 1, 1);
        INSERT INTO profiles (id, tenant_id, display_name, email, role, books_enabled, created_at)
          VALUES ('learner', 'ses', '受講者', 'l@example.com', 'student', 0, 1);
        INSERT INTO books (id, owner_id, package_id, title, authors, created_at, updated_at) VALUES
          ('done', 'learner', 'p1', '読了', '[]', 1, 1),
          ('half', 'learner', 'p2', '途中', '[]', 1, 1),
          ('empty', 'learner', 'p3', '章なし', '[]', 1, 1);
        INSERT INTO book_chapters (id, book_id, key, "order", title, key_points, summary, questions, content_hash, updated_at) VALUES
          ('d1', 'done', 'c1', 1, '1', '[]', '', '[]', 'h', 1),
          ('d2', 'done', 'c2', 2, '2', '[]', '', '[]', 'h', 1),
          ('h1', 'half', 'c1', 1, '1', '[]', '', '[]', 'h', 1),
          ('h2', 'half', 'c2', 2, '2', '[]', '', '[]', 'h', 1);
        INSERT INTO book_chapter_progress (chapter_id, user_id, passed_at, best_score) VALUES
          ('d1', 'learner', 5, 100), ('d2', 'learner', 6, 100), ('h1', 'learner', 7, 100), ('h2', 'learner', NULL, 50);
        INSERT INTO articles (id, package_id, title, summary, key_points, body, questions, content_hash, status, created_at, updated_at) VALUES
          ('a1', 'ap1', '記事1', '', '[]', '', '[]', 'h', 'published', 1, 1),
          ('a2', 'ap2', '記事2', '', '[]', '', '[]', 'h', 'published', 1, 1);
        INSERT INTO article_progress (article_id, user_id, passed_at, best_score) VALUES
          ('a1', 'learner', 8, 100), ('a2', 'learner', NULL, 20);
      `);
      const counts = (await loadSkillProfileCountsByUser(db, ["learner", "nobody"])).get("learner");
      expect(counts).toMatchObject({ passedReadingQuizzes: 4, completedBooks: 1 });
      expect(
        computeXp(counts ?? { completedLessons: 0, passedQuizzes: 0, clearedStages: 0 }).total,
      ).toBe(4 * 30 + 100);
    } finally {
      fixture.sqlite.close();
    }
  });
});

describe("記事の合格の XP (他人の記事だけ、日本時間の 1 日 3 本まで)", () => {
  const DAY = 24 * 60 * 60 * 1000;
  // 日本時間 2026-12-01 12:00 (UTC 03:00)。
  const day1 = Date.UTC(2026, 11, 1, 3);

  it("自分の記事は数えず、同じ日の 4 本目は数えず、別の日は数える", async () => {
    const fixture = sqliteD1();
    const db = getDb({ DB: fixture.binding } as Env);
    try {
      const articleRows = [...Array.from({ length: 6 }, (_, i) => `o${i}`), "own", "late"];
      fixture.sqlite.exec(`
        INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'テスト', 1, 1);
        INSERT INTO profiles (id, tenant_id, display_name, role, created_at) VALUES
          ('learner', 'ses', '受講者', 'student', 1),
          ('other', 'ses', '他の人', 'student', 1);
        INSERT INTO articles (id, package_id, title, summary, key_points, body, questions, content_hash, status, author_id, created_at, updated_at) VALUES
          ${articleRows
            .map(
              (id) =>
                `('${id}', 'p-${id}', '記事', '', '[]', '', '[]', 'h', 'published', '${id === "own" ? "learner" : "other"}', 1, 1)`,
            )
            .join(",\n")};
        INSERT INTO article_progress (article_id, user_id, passed_at, best_score) VALUES
          ('o0', 'learner', ${day1}, 100), ('o1', 'learner', ${day1 + 1}, 100),
          ('o2', 'learner', ${day1 + 2}, 100), ('o3', 'learner', ${day1 + 3}, 100),
          ('own', 'learner', ${day1 + 4}, 100),
          ('o4', 'learner', ${day1 + DAY}, 100), ('o5', 'learner', ${day1 + DAY + 1}, 100),
          ('late', 'learner', ${Date.UTC(2026, 11, 1, 14, 59)}, 100),
          ('o0', 'other', ${day1}, 100);
      `);
      const byUser = await loadSkillProfileCountsByUser(db, ["learner", "other"]);
      // 12/1 (日本時間) は o0..o3 と late のうち 3 本、12/2 は o4・o5 の 2 本。
      expect(byUser.get("learner")?.passedReadingQuizzes).toBe(3 + 2);
      // other は自分が作者の記事 (o0) の合格なので数えない。
      expect(byUser.get("other")?.passedReadingQuizzes).toBe(0);
    } finally {
      fixture.sqlite.close();
    }
  });
});

describe("スキルプロフィールの問題レッスン (実 SQLite)", () => {
  const caller: Caller = { id: "learner", role: "student", name: "受講者", email: null };

  it("動画 1 本と提出済みの問題 1 問の経験値を含む", async () => {
    const fixture = sqliteD1();
    const db = getDb({ DB: fixture.binding } as Env);
    try {
      await db.batch([
        db.insert(tenants).values({ id: "ses", name: "テスト" }),
        db.insert(profiles).values({ id: "learner", displayName: "受講者", role: "student" }),
        db.insert(stages).values({ id: "stage", slug: "stage", title: "ステージ" }),
        db.insert(sections).values({ id: "unit", stageId: "stage", title: "単元" }),
        db.insert(lessons).values([
          { id: "video", sectionId: "unit", title: "動画", type: "video" },
          {
            id: "problem",
            sectionId: "unit",
            title: "問1",
            type: "text",
            problemTaskId: "task",
            problemId: "q01",
          },
        ]),
        db.insert(tasks).values({
          id: "task",
          sectionId: "unit",
          title: "課題",
          kind: "practice",
          pattern: "example",
          estimatedMinutes: 5,
          order: 1,
          contentHash: "hash",
          definition: "{}",
          bundle: "{}",
        }),
        db.insert(taskProblemResults).values({
          userId: "learner",
          taskId: "task",
          problemId: "q01",
          contentHash: "hash",
          path: "src/q01.ts",
          code: "code",
          sha256: "sha",
          firstPassedAt: new Date(1),
          updatedAt: new Date(1),
        }),
        db.insert(lessonProgress).values({ userId: "learner", lessonId: "video", completed: true }),
      ]);
      const staff = { ...caller, id: "staff", role: "admin" as const };
      await db.insert(profiles).values({ id: staff.id, displayName: "管理者", role: staff.role });
      await db.insert(lessonProgress).values([
        { userId: staff.id, lessonId: "problem", completed: true },
        { userId: staff.id, lessonId: "video", completed: true },
      ]);
      const counts = await loadSkillProfileCountsByUser(db, [caller.id, staff.id]);
      expect(counts.get(caller.id)).toEqual(await loadSkillProfileCounts(db, caller));
      expect(counts.get(staff.id)).toEqual(await loadSkillProfileCounts(db, staff));
      expect(counts.get(caller.id)?.completedLessons).toBe(2);
      expect(counts.get(staff.id)?.completedLessons).toBe(1);

      const xpOf = async () => {
        const counts = await loadSkillProfileCounts(db, caller);
        return computeXp(counts);
      };
      expect(await xpOf()).toMatchObject({
        completedLessons: 2,
        fromLessons: 2 * XP_PER_LESSON,
        total: 2 * XP_PER_LESSON,
      });

      await db.insert(lessonProgress).values({
        userId: "learner",
        lessonId: "problem",
        completed: true,
      });
      expect(await xpOf()).toMatchObject({
        completedLessons: 2,
        fromLessons: 2 * XP_PER_LESSON,
      });
    } finally {
      fixture.sqlite.close();
    }
  });

  it("問題の提出日を完了に数え、問題レッスンの写しと期間外の提出は数えない", async () => {
    const fixture = sqliteD1();
    const db = getDb({ DB: fixture.binding } as Env);
    try {
      const fromMs = studyDateStartMs("2026-11-01");
      await db.batch([
        db.insert(tenants).values({ id: "ses", name: "テスト" }),
        db.insert(profiles).values({ id: "learner", displayName: "受講者", role: "student" }),
        db.insert(stages).values({ id: "stage", slug: "stage", title: "ステージ" }),
        db.insert(sections).values({ id: "unit", stageId: "stage", title: "単元" }),
        db.insert(lessons).values([
          { id: "video", sectionId: "unit", title: "動画", type: "video" },
          {
            id: "problem",
            sectionId: "unit",
            title: "問1",
            type: "text",
            problemTaskId: "task",
            problemId: "q01",
          },
          {
            id: "problem-2",
            sectionId: "unit",
            title: "問2",
            type: "text",
            problemTaskId: "task",
            problemId: "q02",
          },
        ]),
        db.insert(tasks).values({
          id: "task",
          sectionId: "unit",
          title: "課題",
          kind: "practice",
          pattern: "example",
          estimatedMinutes: 5,
          order: 1,
          contentHash: "hash",
          definition: "{}",
          bundle: "{}",
        }),
        db.insert(taskProblemResults).values([
          {
            userId: "learner",
            taskId: "task",
            problemId: "q01",
            contentHash: "hash",
            path: "src/q01.ts",
            code: "code",
            sha256: "sha",
            firstPassedAt: new Date("2026-10-01T03:00:00Z"),
            updatedAt: new Date("2026-10-01T03:00:00Z"),
          },
          {
            userId: "learner",
            taskId: "task",
            problemId: "q02",
            contentHash: "hash",
            path: "src/q02.ts",
            code: "code",
            sha256: "sha",
            firstPassedAt: new Date("2026-11-20T03:00:00Z"),
            updatedAt: new Date("2026-11-20T03:00:00Z"),
          },
        ]),
        db.insert(lessonProgress).values([
          {
            userId: "learner",
            lessonId: "video",
            completed: true,
            updatedAt: new Date("2026-11-19T03:00:00Z"),
          },
          {
            userId: "learner",
            lessonId: "problem",
            completed: true,
            updatedAt: new Date("2026-11-18T03:00:00Z"),
          },
        ]),
      ]);
      const completions = await loadFocusCompletions(db, caller, fromMs);
      expect(completions).toEqual([
        { stageId: "stage", date: "2026-11-19" },
        { stageId: "stage", date: "2026-11-20" },
      ]);
    } finally {
      fixture.sqlite.close();
    }
  });
});
