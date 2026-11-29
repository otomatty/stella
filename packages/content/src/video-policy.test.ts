import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseStoryboard, type Scene, type VideoStoryboard } from "./video-storyboard.js";

const boardScene: Scene = {
  kind: "board",
  id: "one",
  title: "入力",
  board: "one",
  reset: true,
  beats: [{ say: "入力を示します。", show: ["node"] }],
};
function storyboard(scenes: Scene[]): VideoStoryboard {
  return {
    schema: 2,
    brief: {
      goal: "入力を説明します。",
      stuck: "入力が不明です。",
      points: ["入力です。"],
      leaveOut: ["出力"],
    },
    boards: {
      one: { cols: 1, rows: 1, nodes: [{ id: "node", label: "入力", icon: "file", at: [1, 1] }] },
      renamed: {
        cols: 1,
        rows: 1,
        nodes: [{ id: "node", label: "別名", icon: "file", at: [1, 1] }],
      },
      wide: { cols: 2, rows: 1, nodes: [{ id: "node", label: "入力", icon: "file", at: [1, 1] }] },
    },
    scenes: scenes.map((scene, i) => ({ ...scene, id: `scene-${i}` })),
  };
}
function warnings(sb: VideoStoryboard, text: string) {
  const result = parseStoryboard(sb);
  expect(result.issues.filter((issue) => issue.level === "error")).toEqual([]);
  expect(result.storyboard).toBeDefined();
  return result.issues.filter((issue) => issue.level === "warning" && issue.message.includes(text));
}
describe("schema 2 の表現の警告", () => {
  it.each([2, 3, 5])("art %i 枚は3枚以上で1件警告する", (count) => {
    const sb = storyboard([boardScene]);
    sb.art = Object.fromEntries(
      Array.from({ length: count }, (_, i) => [
        `art-${i}`,
        { prompt: "細かい挿絵", aspect: "1:1" as const },
      ]),
    );
    const result = warnings(sb, "Gemini のイラスト");
    expect(result).toHaveLength(count >= 3 ? 1 : 0);
    if (count >= 3) expect(result[0].message).toContain(`${count} 枚`);
  });
  it("schema 1 はイラストの数も連続する形も警告しない", () => {
    const sb = JSON.parse(
      readFileSync(new URL("./__fixtures__/board-video.json", import.meta.url), "utf8"),
    );
    sb.art = { a: { prompt: "挿絵" }, b: { prompt: "挿絵" }, c: { prompt: "挿絵" } };
    expect(warnings(sb, "Gemini のイラスト")).toEqual([]);
    expect(warnings(sb, "同じ形の場面")).toEqual([]);
  });
  it.each([2, 3, 5])("同じ形の board が %i 個続く並びをまとめて警告する", (count) => {
    const sb = storyboard(
      Array.from({ length: count }, (_, i) => ({
        ...boardScene,
        board: i % 2 ? "renamed" : "one",
      })),
    );
    expect(warnings(sb, "同じ形の場面")).toHaveLength(count >= 3 ? 1 : 0);
  });
  it("別の形が入ったら連続を切り、並びごとに警告する", () => {
    const wide = { ...boardScene, board: "wide" };
    expect(
      warnings(storyboard([boardScene, boardScene, wide, boardScene, boardScene]), "同じ形の場面"),
    ).toHaveLength(0);
    const run = [boardScene, boardScene, boardScene];
    const result = warnings(storyboard([...run, wide, ...run]), "同じ形の場面");
    expect(result.map((issue) => issue.path)).toEqual(["scenes[0]", "scenes[4]"]);
  });
  it("code は対象外で、前後の並びも切る", () => {
    const code: Scene = {
      kind: "code",
      id: "code",
      title: "値",
      code: ["const value = 1;"],
      beats: [{ say: "値を入れます。", type: [0] }],
    };
    expect(warnings(storyboard([code, code, code]), "同じ形の場面")).toHaveLength(0);
    expect(
      warnings(storyboard([boardScene, boardScene, code, boardScene, boardScene]), "同じ形の場面"),
    ).toHaveLength(0);
  });
  it.each([
    { kind: "motion", motion: "local:sample", beats: [{ say: "動かします。" }] },
    { kind: "view", image: "shot:claude/sample", beats: [{ say: "入力です。", zoom: "input" }] },
  ] as const)("$kind は同じ部品・素材が続くと警告する", (scene) => {
    const item = { ...scene, id: "one", title: "入力", beats: [...scene.beats] } as Scene;
    expect(warnings(storyboard([item, item, item]), "同じ形の場面")).toHaveLength(1);
    const different =
      item.kind === "motion"
        ? { ...item, motion: "local:other" as const }
        : { ...item, image: "shot:claude/other" };
    expect(warnings(storyboard([item, different, item]), "同じ形の場面")).toHaveLength(0);
  });
});
