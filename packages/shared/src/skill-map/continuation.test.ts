import { describe, expect, it, vi } from "vitest";
import { findContinuationStageId } from "./continuation.js";
import type { SkillMapStage } from "./evaluate.js";

vi.mock("./appearances.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./appearances.js")>();
  return {
    ...actual,
    appearancePrerequisitesOf: (slug: string) =>
      slug === "replica" ? { 基礎: ["a"], 発展: ["x"] } : actual.appearancePrerequisitesOf(slug),
  };
});

function stage(slug: string, prerequisites: string[] = []): SkillMapStage {
  return { id: `id-${slug}`, slug, title: slug, category: "基礎", prerequisites };
}

const a = stage("a");
const b = stage("b", ["a"]);
const done = new Set([a.id]);
const canStart = () => true;

describe("findContinuationStageId", () => {
  it("始められる子が 1 つならその ID を返す", () => {
    expect(findContinuationStageId([a, b], a.id, done, canStart)).toBe(b.id);
  });

  it("本土はカテゴリが違っても同じコースなので、子が 1 つなら続きを返す", () => {
    const frontEnd = { ...b, category: "フロントエンド" };
    expect(findContinuationStageId([a, frontEnd], a.id, done, canStart)).toBe(frontEnd.id);
  });

  it("本土の別々のカテゴリに子が 2 つあれば選ばない", () => {
    const frontEnd = { ...b, category: "フロントエンド" };
    const backEnd = { ...stage("c", ["a"]), category: "バックエンド" };
    expect(findContinuationStageId([a, frontEnd, backEnd], a.id, done, canStart)).toBeUndefined();
  });

  it("本土から島の入口へは続きにしない", () => {
    const islandEntry = { ...b, category: "開発ラボG" };
    expect(findContinuationStageId([a, islandEntry], a.id, done, canStart)).toBeUndefined();
  });

  it("島からは同じ島の子だけを数える", () => {
    const islandOrigin = { ...a, category: "開発ラボG" };
    const sameIsland = { ...b, category: islandOrigin.category };
    const otherIsland = { ...stage("other", ["a"]), category: "AWS資格" };
    const mainland = stage("mainland", ["a"]);
    expect(
      findContinuationStageId(
        [islandOrigin, sameIsland, otherIsland, mainland],
        a.id,
        done,
        canStart,
      ),
    ).toBe(sameIsland.id);
  });

  it("始められる子が 2 つなら選ばない", () => {
    const c = stage("c", ["a"]);
    const cleared = stage("cleared", ["a"]);
    const later = stage("later", ["cleared"]);
    expect(
      findContinuationStageId(
        [a, b, c, cleared, later],
        a.id,
        new Set([a.id, cleared.id]),
        canStart,
      ),
    ).toBeUndefined();
  });

  it("同じコースで親の線がつながる子だけを数える", () => {
    const islandEntry = { ...stage("other", ["a"]), category: "開発ラボG" };
    const otherParent = { ...stage("other-parent", ["a", "x"]), parent: "x" };
    const child = { ...stage("child", ["x", "a"]), parent: "a", category: "フロントエンド" };
    expect(
      findContinuationStageId([a, islandEntry, otherParent, child], a.id, done, canStart),
    ).toBe(child.id);
  });

  it("複製の星は同じカテゴリに定義されていても子に数えない", () => {
    const replica = stage("replica", ["a", "x"]);
    expect(findContinuationStageId([a, b, replica], a.id, done, canStart)).toBe(b.id);
  });

  it("起点が未クリアなら選ばない", () => {
    expect(findContinuationStageId([a, b], a.id, new Set(), canStart)).toBeUndefined();
  });

  it("ロックや霧で始められない子は選ばない", () => {
    expect(findContinuationStageId([a, b], a.id, done, () => false)).toBeUndefined();
  });

  it("クリア済みの一本道をたどって次に始められる子を返す", () => {
    const c = stage("c", ["b"]);
    const d = stage("d", ["c"]);
    const locked = stage("locked", ["a"]);
    expect(
      findContinuationStageId(
        [a, b, c, d, locked],
        a.id,
        new Set([a.id, b.id, c.id]),
        (id) => id === d.id,
      ),
    ).toBe(d.id);
  });

  it("クリア済みの子が複数ならその先を選ばない", () => {
    const c = stage("c", ["a"]);
    const d = stage("d", ["b"]);
    expect(
      findContinuationStageId([a, b, c, d], a.id, new Set([a.id, b.id, c.id]), canStart),
    ).toBeUndefined();
  });

  it("親の線が循環していてもステージ数で止まる", () => {
    const locked = stage("locked", ["a"]);
    const cannotStart = vi.fn(() => false);
    expect(
      findContinuationStageId(
        [stage("a", ["b"]), b, locked],
        a.id,
        new Set([a.id, b.id]),
        cannotStart,
      ),
    ).toBeUndefined();
    expect(cannotStart).toHaveBeenCalledTimes(2);
  });
});
