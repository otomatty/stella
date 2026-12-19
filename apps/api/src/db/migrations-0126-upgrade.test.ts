import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { drizzle } from "drizzle-orm/d1";
import { expect, it } from "vitest";
import { loadCompletedProblemSteps } from "../lib/lesson-progress-write.js";
import { loadSkillProfileCountsByUser } from "../lib/skill-map-data.js";
import { countableProblemResults } from "../lib/task-problem-hashes.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import * as schema from "./schema.js";

const TAG = "0126_devlab_problem_credits";
const first = "devlab-ts-ch01/u03-type-inference/q03";
const classes = "devlab-ts-ch06/u01-class-basics/q01";
const extra = "devlab-ts-ch09/u100-extra/extra";
const other = "devlab-training/u01-practice/q01";
const setup = "devlab-ts-ch00/u00-setup/q01";
const drill = "q01-class-basics-drill";
const problems = (ids: string[]) =>
  JSON.stringify({ problems: ids.map((id) => ({ id, title: id })) });

it("0126 は教材更新時に既存の合格だけを同じ問番号に引き継ぎ、06章の旧ドリルは20問に展開する", async () => {
  const { sqlite, binding } = sqliteD1({ beforeMigration: TAG });
  const db = drizzle(binding, { schema });
  try {
    sqlite.exec(`
      insert into tenants (id, name, created_at, updated_at) values ('ses', 'テスト', 1, 1);
      insert into profiles (id, tenant_id, role, display_name, created_at) values
        ('learner', 'ses', 'student', '受講者', 1), ('second', 'ses', 'student', '別の受講者', 1);
      insert into stages (id, tenant_id, slug, title, created_at, updated_at)
        values ('stage', 'ses', 'test-stage', 'ステージ', 1, 1);
      insert into sections (id, stage_id, title, created_at) values ('unit', 'stage', '単元', 1);
      insert into integration_clients (id,name,token_hash,token_prefix,created_at,updated_at)
        values ('client','連携','hash','test',1,1);
      insert into groups (id,name,client_id,external_key,created_at,updated_at) values ('team','開発','client','lab',1,1);
      insert into group_members (group_id,profile_id,joined_at) values ('team','learner',1);
    `);
    const insert = sqlite.prepare(`insert into tasks
      (id, section_id, title, kind, pattern, skills, estimated_minutes, "order", content_hash, definition, bundle)
      values (?, 'unit', '課題', 'basic', 'p', '{}', 10, 0, 'old', ?, '{}')`);
    const old = [
      "q03-01-start",
      "q03-02-previous",
      "q03-03-pending",
      "q03-04-fix",
      "q03-05-empty",
      "q03-06-new",
    ];
    insert.run(first, problems(old));
    insert.run(classes, problems([drill, "q01-class-basics"]));
    insert.run(other, problems(["q01-01-previous"]));
    insert.run(extra, problems(["e01-advanced"]));
    insert.run(setup, problems(["q01-hello"]));
    const pass = sqlite.prepare(`insert into task_problem_results
      (user_id, task_id, problem_id, content_hash, path, code, sha256, attempts, source, style_status, first_passed_at, updated_at)
      values (?, ?, ?, 'old', 'src/file.ts', 'export const x = 1;', 'sha', 2, ?, ?, ?, 2000)`);
    pass.run("learner", first, old[0], "tests", "accept", 1000);
    pass.run("learner", first, old[1], "tests", null, 1000);
    pass.run("learner", first, old[2], "tests", "pending", 0);
    pass.run("learner", first, old[3], "tests", "fix", 500);
    pass.run("learner", first, old[4], "tests", null, 0);
    pass.run("learner", extra, "e01-advanced", "manual", null, 1000);
    pass.run("learner", classes, drill, "tests", null, 1000);
    pass.run("second", classes, "q01-class-basics", "tests", null, 1000);
    pass.run("learner", other, "q01-01-previous", "tests", null, 1000);
    const events = () => sqlite.prepare("select count(*) n from integration_events").get();
    const before = events();
    const sql = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");
    for (const statement of sql.split("--> statement-breakpoint")) sqlite.exec(statement);
    const publish = sqlite.prepare(
      "update tasks set definition = ?, content_hash = ? where id = ?",
    );
    // migrate と seed の間に受理した合格も残す。
    pass.run("learner", setup, "q01-hello", "tests", null, 1000);
    expect(events()?.n).toBe(Number(before?.n) + 1);
    const atSeed = events();
    const next = [old[1].replace("previous", "changed"), old[0], ...old.slice(2)];
    const split = Array.from(
      { length: 20 },
      (_, i) => `q01-${String(i + 1).padStart(2, "0")}-class`,
    );
    publish.run(problems(next), "new", first);
    publish.run(problems([...split, "q01-class-basics"]), "new", classes);
    publish.run(problems(["e01-advanced"]), "new", extra);
    publish.run(problems(["q01-01-changed"]), "new", other);
    publish.run(problems(["q01-hello"]), "new", setup);
    expect(events()).toEqual(atSeed);
    expect(sqlite.prepare("select * from devlab_pending_revisions").all()).toEqual([]);
    const rows = await db.select().from(schema.taskProblemResults);
    const credited = rows.filter((row) => row.creditHash === "new");
    const creditedIds = (id: string, user = "learner") =>
      credited
        .filter((row) => row.userId === user && row.taskId === id)
        .map((row) => row.problemId)
        .sort();
    expect(creditedIds(first)).toEqual(["q03-01-start", "q03-02-changed"]);
    expect(credited.find((row) => row.problemId === "q03-02-changed")).toMatchObject({
      creditFromId: old[1],
      contentHash: "old",
      path: "src/file.ts",
      code: "export const x = 1;",
      attempts: 2,
      source: "tests",
      firstPassedAt: new Date(1000),
      updatedAt: new Date(2000),
    });
    expect(creditedIds(first, "second")).toEqual([]);
    expect(creditedIds(classes)).toEqual(split);
    expect(creditedIds(classes, "second")).toEqual(["q01-class-basics"]);
    expect(credited.filter((row) => row.creditFromId === drill && row.code)).toHaveLength(1);
    expect(creditedIds(setup)).toEqual(["q01-hello"]);
    expect(creditedIds(extra)).toEqual(["e01-advanced"]);
    expect(credited.find((row) => row.taskId === extra)?.source).toBe("manual");
    expect(creditedIds(other)).toEqual([]);
    expect(
      countableProblemResults(
        rows.filter((row) => row.taskId === first),
        "new",
        false,
      ),
    ).toHaveLength(2);
    expect(countableProblemResults(credited, "later", false)).toHaveLength(0);
    const lesson = sqlite.prepare(`insert into lessons
      (id,section_id,title,type,problem_task_id,problem_id,created_at,updated_at)
      values (?,'unit','問題','text',?,?,1,1)`);
    for (const id of next) lesson.run(id, first, id);
    for (const id of split) lesson.run(id, classes, id);
    const steps = await loadCompletedProblemSteps(db, ["learner", "second"]);
    expect(steps.map((row) => row.lessonId).sort()).toEqual([...split, old[0], next[0]]);
    expect(steps.filter((row) => row.source === "legacy-pass")).toHaveLength(19);
    const ownCounts = await loadSkillProfileCountsByUser(db, ["learner"]);
    const adminCounts = await loadSkillProfileCountsByUser(db, ["learner"], steps);
    expect(ownCounts.get("learner")?.completedLessons).toBe(3);
    expect(adminCounts).toEqual(ownCounts);
    const activity = await loadCompletedProblemSteps(db, ["learner"], split, undefined, {
      excludeLegacyPass: true,
    });
    expect(activity.map((row) => row.lessonId)).toEqual([split[0]]);
    const deferred = await loadCompletedProblemSteps(db, ["learner"], split, undefined, {
      deferCode: true,
    });
    expect(deferred.map((row) => row.lessonId).sort()).toEqual(split);
    // もう一度 seed しても、その後に変わった問題には自動で合格させない。
    publish.run(problems(next), "new", first);
    publish.run(problems(next), "later", first);
    expect(await loadCompletedProblemSteps(db, ["learner"], next)).toHaveLength(0);
    expect(sqlite.prepare("pragma foreign_key_check").all()).toEqual([]);
  } finally {
    sqlite.close();
  }
});
