/**
 * 完了をサーバーが決めるレッスン (問題・課題一覧) の取り込み (#288)。
 *
 * サーバーが完了を取り消しても、手元の完了と OR で合わせると完了のまま表示され続ける。
 * 取り込みでは、サーバーが決めるレッスンだけ完了をサーバーの値で置き換え、
 * それ以外のレッスンの完了は従来どおり手元の値も残す。
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import type { LessonProgressEntry, LessonProgressMap } from "./lesson-progress.js";
import {
  configureRemoteSync,
  flushNow,
  getEntry,
  markComplete,
  recordPage,
  whenProgressReady,
  withServerCompletion,
} from "./lesson-progress.js";

const { remote, upsert } = vi.hoisted(() => ({
  remote: {
    entries: {} as Record<string, LessonProgressEntry>,
    serverDecided: new Set<string>(),
  },
  upsert: vi.fn(async () => []),
}));
vi.mock("./lesson-progress-api", () => ({
  fetchProgressForUser: async () => ({
    entries: remote.entries,
    serverDecided: remote.serverDecided,
  }),
  upsertProgressBatch: upsert,
}));

let sequence = 0;
const id = (n: number) => `22222222-2222-4222-8222-${String(sequence * 10 + n).padStart(12, "0")}`;
const at = "2026-12-01T00:00:00.000Z";

afterEach(() => {
  configureRemoteSync(null);
  flushNow();
  upsert.mockClear();
  remote.entries = {};
  remote.serverDecided = new Set();
});

async function hydrate(): Promise<void> {
  configureRemoteSync({ userId: `server-decided-${sequence}` });
  await whenProgressReady();
}

describe("withServerCompletion", () => {
  it("サーバーが決めるレッスンだけ完了をサーバーの値にし、ほかの項目は残す", () => {
    const merged: LessonProgressMap = {
      revoked: { completed: true, viewedPages: [1, 2], updatedAt: at },
      kept: { completed: true, updatedAt: at },
      granted: { completed: false, updatedAt: at },
      local: { completed: true, updatedAt: at },
    };
    const result = withServerCompletion(
      merged,
      { kept: { completed: true, updatedAt: at }, granted: { completed: true, updatedAt: at } },
      new Set(["revoked", "kept", "granted", "absent"]),
    );
    expect(result).toEqual({
      revoked: { completed: false, viewedPages: [1, 2], updatedAt: at },
      kept: { completed: true, updatedAt: at },
      granted: { completed: true, updatedAt: at },
      local: { completed: true, updatedAt: at },
    });
  });
});

describe("取り込みでサーバーの取り消しを反映する", () => {
  it("サーバーが行を返さない取り消し済みの問題は、手元の完了を外す", async () => {
    sequence += 1;
    configureRemoteSync(null);
    markComplete(id(1));
    recordPage(id(1), 1, 3);
    remote.serverDecided = new Set([id(1)]);

    await hydrate();

    expect(getEntry(id(1))).toMatchObject({ completed: false, viewedPages: [1] });
  });

  it("サーバーが未完了で返した問題も、手元の完了を外す", async () => {
    sequence += 1;
    configureRemoteSync(null);
    markComplete(id(1));
    remote.entries = { [id(1)]: { completed: false, updatedAt: at } };
    remote.serverDecided = new Set([id(1)]);

    await hydrate();

    expect(getEntry(id(1))?.completed).toBe(false);
  });

  it("サーバーが決めないレッスンは、従来どおり手元の完了を残す", async () => {
    sequence += 1;
    configureRemoteSync(null);
    markComplete(id(1));
    markComplete(id(2));
    remote.entries = { [id(1)]: { completed: false, updatedAt: at } };
    remote.serverDecided = new Set([id(3)]);

    await hydrate();

    expect(getEntry(id(1))?.completed).toBe(true);
    expect(getEntry(id(2))?.completed).toBe(true);
  });

  it("古い API (ID の一覧が無い) では従来どおり手元の完了を残す", async () => {
    sequence += 1;
    configureRemoteSync(null);
    markComplete(id(1));
    remote.entries = { [id(1)]: { completed: false, updatedAt: at } };

    await hydrate();

    expect(getEntry(id(1))?.completed).toBe(true);
  });

  it("サーバーが完了とした問題は完了にする", async () => {
    sequence += 1;
    remote.entries = { [id(1)]: { completed: true, updatedAt: at } };
    remote.serverDecided = new Set([id(1)]);

    await hydrate();

    expect(getEntry(id(1))?.completed).toBe(true);
  });
});
