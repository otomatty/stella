import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { localMotionNames, localMotionSource } from "../../src/local-motions.js";
import {
  parseStoryboard,
  type MotionScene,
  type StoryboardContext,
} from "../../src/video-storyboard.js";
import { unitContentHash } from "../../src/check-source-references.js";
import { sceneTimelines } from "../../src/scene-timeline.js";
import { motionEntry } from "./motion-entry.js";
import { motionSceneProps } from "./remotion-render.js";
import { storyboardAssets } from "./storyboard-assets.js";
import { sceneCacheHash, sceneVideoSourceHash } from "./scene-cache.js";

const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});
function fixture() {
  const root = mkdtempSync(join(tmpdir(), "stella-local-motion-"));
  roots.push(root);
  const topic = join(root, "stages/example/modules/u01/l01/t01");
  const write = (path: string, data: string | Buffer) => {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, data);
  };
  write(join(root, "stages/example/stage.json"), JSON.stringify({ title: "見本", modules: {} }));
  write(
    join(topic, "motions/sample.tsx"),
    'import { label } from "./labels"; import image from "../../../../../../../shots/claude/one.png"; export default () => null;',
  );
  write(join(topic, "motions/labels.ts"), 'export { label } from "./nested";');
  write(join(topic, "motions/nested.ts"), 'export const label = "日本語";');
  const png = join(root, "shots/claude/one.png");
  write(
    png,
    Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j9VQAAAAASUVORK5CYII=",
      "base64",
    ),
  );
  return { root, topic, write, png };
}
const scene: MotionScene = {
  kind: "motion",
  id: "local",
  title: "動き",
  motion: "local:sample",
  beats: [{ say: "出します。" }],
};
const board = {
  schema: 2 as const,
  brief: {
    goal: "動きを書けます。",
    stuck: "ずれます。",
    points: ["時刻です。"],
    leaveOut: ["立体"],
  },
  scenes: [scene],
};

describe("ローカル motion", () => {
  it.each(["js", "jsx", "mjs", "cjs", "ts", "tsx", "mts", "cts"])(
    "%s の先の依存もハッシュと本文に含める",
    (ext) => {
      const { root, topic, write } = fixture();
      rmSync(join(topic, "motions/labels.ts"));
      rmSync(join(topic, "motions/nested.ts"));
      write(join(topic, "motions/sample.tsx"), `import './labels.${ext}';`);
      write(join(topic, `motions/labels.${ext}`), `export { label } from './nested.${ext}';`);
      write(join(topic, `motions/nested.${ext}`), 'export const label = "変更前";');
      const before = localMotionSource(root, topic, "sample");
      expect(before.files).toContain(join(topic, `motions/nested.${ext}`));
      write(join(topic, `motions/nested.${ext}`), 'export const label = "変更後";');
      const after = localMotionSource(root, topic, "sample");
      expect(after.hash).not.toBe(before.hash);
      expect(after.text).toContain("後");
    },
  );

  it("from や import/require というメソッド・文字列・コメントを依存と誤認しない", () => {
    const { root, topic, write } = fixture();
    write(
      join(topic, "motions/sample.tsx"),
      `
      labels.from("./missing"); labels.import("./missing"); labels.require("./missing");
      labels?.from("./missing"); const text = 'import "./missing"';
      // export { x } from "./missing";
      /* require("./missing") */
      export default () => null;
    `,
    );
    expect(localMotionSource(root, topic, "sample").files).toHaveLength(1);
  });

  it.each([
    'import "./nested";',
    'import { label as from } from "./nested";',
    'import label from "./nested";',
    'import * as labels from "./nested";',
    'import label, { other } from "./nested";',
    'export { label } from "./nested";',
    'export * from "./nested";',
    'export * as labels from "./nested";',
    'import("./nested");',
    'require("./nested");',
  ])("依存の構文を拾う: %s", (source) => {
    const { root, topic, write } = fixture();
    write(join(topic, "motions/sample.tsx"), source);
    expect(localMotionSource(root, topic, "sample").files).toContain(
      join(topic, "motions/nested.ts"),
    );
  });

  it("JS の先でもトピック外への import を拒む", () => {
    const { root, topic, write } = fixture();
    rmSync(join(topic, "motions/nested.ts"));
    write(join(topic, "motions/sample.tsx"), 'import "./labels.js";');
    write(join(topic, "motions/labels.ts"), 'export { label } from "./nested.js";');
    write(join(topic, "motions/nested.js"), 'import "../../outside.js";');
    write(resolve(topic, "../outside.js"), 'export const label = "外部";');
    expect(() => localMotionSource(root, topic, "sample")).toThrow("トピック内");
  });

  it("形・存在を検査し、文の数を固定しない", () => {
    const context: StoryboardContext = {
      shots: {},
      artFiles: new Set(),
      localMotions: new Set(["sample"]),
    };
    for (const count of [1, 3, 15]) {
      const json = {
        ...board,
        scenes: [{ ...scene, beats: Array.from({ length: count }, () => ({ say: "出します。" })) }],
      };
      expect(parseStoryboard(json).storyboard).toBeDefined();
      expect(parseStoryboard(json, context).storyboard).toBeDefined();
    }
    expect(parseStoryboard(board, { ...context, localMotions: new Set() }).issues).toContainEqual(
      expect.objectContaining({ message: "ローカルの部品がありません: sample" }),
    );
    for (const motion of [
      "local:",
      "local:../file",
      "local:Sample",
      "local:one_two",
      "local:one/two",
    ]) {
      expect(
        parseStoryboard({ ...board, scenes: [{ ...scene, motion }] }).storyboard,
      ).toBeUndefined();
    }
    expect(
      parseStoryboard({ ...board, scenes: [{ ...scene, beats: [] }] }).storyboard,
    ).toBeUndefined();
  });

  it("term・dialog を props から外し、quiz の think を保つ", () => {
    const quiz: MotionScene = {
      ...scene,
      role: "quiz",
      think: 8,
      beats: [
        { say: "出します。" },
        { say: "用語です。", term: { text: "用語", ruby: "ようご" } },
        { say: "形です。", dialog: { title: "形", code: ["const n = 1;"] } },
        { say: "次です。" },
      ],
    };
    expect(
      parseStoryboard({ ...board, scenes: [quiz] }).issues.filter((i) => i.level === "error"),
    ).toEqual([]);
    const [timing] = sceneTimelines([quiz], [[2, 2, 2, 2]], {}, 2);
    const props = motionSceneProps(quiz, timing, false);
    expect(props.beats).toEqual(
      [timing.beats[0], timing.beats[3]].map(({ start, end }) => ({ start, end })),
    );
    expect(props.overlays).toHaveLength(2);
    expect(props.think?.duration).toBe(8);
  });

  it.each([
    "@keyframes fade {}",
    'transition: "opacity 1s"',
    'animation: "fade"',
    'animationName: "fade"',
    '"transition-duration": "1s"',
  ])("依存の CSS アニメーションを拒む: %s", (css) => {
    const { root, topic, write } = fixture();
    write(join(topic, "motions/nested.ts"), css);
    expect(() => storyboardAssets(root, topic, board)).toThrow("CSS のアニメーション");
  });

  it.each([
    'const animation = "fade"; const transition = 1; const animationName = "fade";',
    '<div animation="fade" transition="opacity" />',
    '// @keyframes fade {} animation: "fade"\nexport const value = 1;',
    '/* transition: "opacity 1s"; animationName: "fade"; @keyframes fade {} */',
    'const url = "https://example.com"; // animation: "fade"',
  ])("代入やコメントを CSS と誤検知しない: %s", (source) => {
    const { root, topic, write } = fixture();
    write(join(topic, "motions/nested.ts"), source);
    expect(() => storyboardAssets(root, topic, board)).not.toThrow();
  });

  it("コメントを除いても文字列内の CSS を検査する", () => {
    const { root, topic, write } = fixture();
    write(
      join(topic, "motions/nested.ts"),
      'const url = "https://example.com"; const css = `@keyframes fade {}`;',
    );
    expect(() => storyboardAssets(root, topic, board)).toThrow("CSS のアニメーション");
  });

  it("ソース・相対依存の PNG は映像・動画・単元のハッシュに入り、無関係な共有素材は入らない", () => {
    const { root, topic, write, png } = fixture();
    write(join(topic, "video.json"), JSON.stringify(board));
    const hashes = () => {
      const assets = storyboardAssets(root, topic, board).hashes;
      return [
        sceneCacheHash({
          version: 1,
          board: undefined,
          start: undefined,
          scene,
          timing: { start: 0, duration: 3, beats: [] },
          voice: "fake",
          speeches: [],
          audio: [],
          sfx: [],
          code: {},
          assets,
        }),
        sceneVideoSourceHash({
          version: 1,
          storyboard: board,
          title: "見本",
          takeaway: "時刻です。",
          readings: {},
          voice: "fake",
          assets,
          code: {},
        }),
        unitContentHash(resolve(topic, "../..")),
      ];
    };
    const first = hashes();
    write(join(root, "shots/unrelated.png"), "unrelated");
    expect(hashes()).toEqual(first);
    write(png, Buffer.concat([readFileSync(png), Buffer.from("changed")]));
    const second = hashes();
    for (const [i, hash] of second.entries()) expect(hash).not.toBe(first[i]);
    write(join(topic, "motions/nested.ts"), 'export const label = "変更後";');
    for (const [i, hash] of hashes().entries()) expect(hash).not.toBe(second[i]);
    const source = localMotionSource(root, topic, "sample");
    expect(source.text).toContain("変");
    expect(source.text).toContain("9");
    expect(source.files).toHaveLength(4);
  });

  it("共通入口はそのまま、専用入口はトピックの全 ID とフォント用文字を登録する", () => {
    const { root, topic, write } = fixture();
    expect(motionEntry(root)).toEqual({ entryPoint: join(root, "remotion/index.ts") });
    expect(motionEntry(root, join(root, "empty"))).toEqual(motionEntry(root));
    write(join(topic, "motions/second.tsx"), "export default () => null;");
    expect([...localMotionNames(topic)].sort()).toEqual(["sample", "second"]);
    const entry = motionEntry(root, topic);
    expect(entry.entryPoint).toContain(join("dist", "motion-entry"));
    const source = readFileSync(entry.entryPoint, "utf8");
    expect(source).toContain('motionComponents["local:sample"]');
    expect(source).toContain('motionComponents["local:second"]');
    expect(source).toContain("日本語");
    expect(source).toContain("registerRoot(Root)");
    expect(source).not.toContain("node_modules");
  });

  it("見本の三つの部品と絵コンテを検査する", () => {
    const root = resolve(import.meta.dirname, "../..");
    const topic = join(root, "templates/video-motion");
    const json = JSON.parse(readFileSync(join(topic, "video.json"), "utf8"));
    const assets = storyboardAssets(root, topic, json, { onlyReferenced: true });
    expect(parseStoryboard(json, assets.context).issues.filter((i) => i.level === "error")).toEqual(
      [],
    );
    expect(Object.keys(assets.hashes)).toHaveLength(3);
  });
});
