import { mkdtempSync, mkdirSync, writeFileSync, rmSync, utimesSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { storyboardAssetFiles, storyboardAssets, videoContentHash } from "./storyboard-assets.js";
import { sceneCacheHash, type SceneCacheInput } from "./scene-cache.js";
import { parseStoryboard } from "../../src/video-storyboard.js";

const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j9VQAAAAASUVORK5CYII=",
  "base64",
);
describe("絵コンテのローカル素材", () => {
  it("共有ファイルの控えを使っても文脈・画像・ハッシュ・クリップが一致する", () => {
    const root = mkdtempSync(join(tmpdir(), "stella-shared-assets-"));
    try {
      mkdirSync(join(root, "clips/web"), { recursive: true });
      mkdirSync(join(root, "shots/web"), { recursive: true });
      const shot = { width: 1, height: 1, regions: { button: [0, 0, 1, 1] } };
      const clip = {
        ...shot,
        video: "clips/one.mp4",
        fps: 30,
        duration: 2,
        marks: { open: [0, 1] },
      };
      writeFileSync(join(root, "clips/web/one.json"), JSON.stringify(clip));
      writeFileSync(join(root, "clips/one.mp4"), "video");
      writeFileSync(join(root, "shots/web/one.json"), JSON.stringify(shot));
      writeFileSync(join(root, "shots/web/one.png"), png);
      const sb = {
        scenes: [{ kind: "view", image: "shot:web/one", beats: [{ clip: "web/one#open" }] }],
      };
      writeFileSync(join(root, "clips/web/unrelated.json"), "not json");
      writeFileSync(join(root, "shots/web/unrelated.json"), "not json");
      writeFileSync(join(root, "shots/web/unrelated.png"), png);
      const files = storyboardAssetFiles(root);
      const options = { onlyReferenced: true };
      const expected = storyboardAssets(root, root, sb, options);
      expect(storyboardAssets(root, root, sb, { ...options, files })).toEqual(expected);
      rmSync(join(root, "clips/web/one.json"));
      rmSync(join(root, "shots/web/one.json"));
      expect(storyboardAssets(root, root, sb, { ...options, files })).toEqual(expected);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("ハッシュを省いても挿絵・ショット・クリップの情報は一致する", () => {
    const root = mkdtempSync(join(tmpdir(), "stella-assets-no-hashes-"));
    try {
      mkdirSync(join(root, "clips/web"), { recursive: true });
      mkdirSync(join(root, "shots/web"), { recursive: true });
      mkdirSync(join(root, "assets/art"), { recursive: true });
      const shot = { width: 1, height: 1, regions: { button: [0, 0, 1, 1] } };
      const clip = {
        ...shot,
        video: "clips/one.mp4",
        fps: 30,
        duration: 2,
        marks: { open: [0, 1] },
      };
      writeFileSync(join(root, "clips/web/one.json"), JSON.stringify(clip));
      writeFileSync(join(root, "clips/one.mp4"), "video");
      writeFileSync(join(root, "shots/web/one.json"), JSON.stringify(shot));
      writeFileSync(join(root, "shots/web/one.png"), png);
      writeFileSync(join(root, "assets/art/read.png"), png);
      const sb = {
        art: { read: { prompt: "Learner", regions: { face: [0, 0, 0.5, 1] } } },
        scenes: [
          {
            kind: "view",
            image: "shot:web/one",
            beats: [{ image: "art:read" }, { clip: "web/one#open" }],
          },
        ],
      };
      const expected = storyboardAssets(root, root, sb);
      expect(Object.keys(expected.hashes)).toEqual(
        expect.arrayContaining(["art:read", "shot:web/one", "clip:web/one#open"]),
      );
      expect(storyboardAssets(root, root, sb, { hashes: false })).toEqual({
        ...expected,
        hashes: {},
      });
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it.each([7, 24])("署名が不正な %i バイトの挿絵はハッシュの有無にかかわらず拒む", (length) => {
    const root = mkdtempSync(join(tmpdir(), "stella-invalid-art-"));
    try {
      mkdirSync(join(root, "assets/art"), { recursive: true });
      const file = join(root, "assets/art/read.png");
      writeFileSync(file, Buffer.alloc(length));
      const sb = {
        art: { read: { prompt: "Learner" } },
        scenes: [{ kind: "view", image: "art:read" }],
      };
      const error = new Error(`PNG ではありません: ${file}`);
      expect(() => storyboardAssets(root, root, sb)).toThrow(error);
      expect(() => storyboardAssets(root, root, sb, { hashes: false })).toThrow(error);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("ショットのピクセル・art の割合を読み、使う画像と JSON の中身をハッシュする", () => {
    const root = mkdtempSync(join(tmpdir(), "stella-assets-"));
    try {
      const topic = join(root, "topic");
      mkdirSync(join(root, "shots/web"), { recursive: true });
      mkdirSync(join(topic, "assets/art"), { recursive: true });
      const shot = { source: "fixture", width: 1, height: 1, regions: { button: [0, 0, 1, 1] } };
      writeFileSync(join(root, "shots/web/one.json"), JSON.stringify(shot));
      writeFileSync(join(root, "shots/web/one.png"), png);
      writeFileSync(join(topic, "assets/art/read.png"), png);
      const sb = {
        art: { read: { prompt: "Learner", regions: { face: [0, 0, 0.5, 1] } } },
        scenes: [{ kind: "view", image: "shot:web/one", beats: [{ image: "art:read" }] }],
      };
      const first = storyboardAssets(root, topic, sb);
      expect(first.images["shot:web/one"].url).toMatch(/^file:/);
      expect(first.images["art:read"].regions.face).toEqual([0, 0, 0.5, 1]);
      expect(first.context.artFiles.has("read")).toBe(true);
      writeFileSync(
        join(root, "shots/web/one.json"),
        JSON.stringify({ ...shot, source: "changed" }),
      );
      const second = storyboardAssets(root, topic, sb);
      expect(second.hashes["shot:web/one"]).not.toBe(first.hashes["shot:web/one"]);
      writeFileSync(
        join(topic, "assets/art/read.png"),
        Buffer.concat([png, Buffer.from("changed")]),
      );
      expect(storyboardAssets(root, topic, sb).hashes["art:read"]).not.toBe(
        first.hashes["art:read"],
      );
      const cache: SceneCacheInput = {
        version: 1,
        board: { cols: 1, rows: 1, nodes: [] },
        start: { image: "shot:web/one", zoom: "all", spot: [], label: [] },
        scene: {
          kind: "view",
          id: "s",
          role: "hook",
          title: "見る",
          image: "shot:web/one",
          beats: [{ say: "見ます。" }],
        },
        timing: { start: 0, duration: 3, beats: [] },
        html: "html",
        voice: "fake",
        speeches: ["見ます。"],
        audio: [],
        sfx: [],
        code: {},
        assets: first.hashes,
      };
      expect(sceneCacheHash(cache)).not.toBe(sceneCacheHash({ ...cache, assets: second.hashes }));
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
  it("素材がなくても文脈を作れ、ショットはエラー・art は警告になる", () => {
    const root = mkdtempSync(join(tmpdir(), "stella-assets-"));
    try {
      mkdirSync(join(root, "shots"));
      const sb = {
        schema: 1,
        brief: { goal: "見る。", stuck: "迷う。", points: ["見る。"], leaveOut: ["内部"] },
        art: { read: { prompt: "Learner" } },
        scenes: [
          {
            kind: "view",
            id: "h",
            role: "hook",
            title: "つかみ",
            image: "art:read",
            beats: [{ say: "迷いますか?" }],
          },
          {
            kind: "view",
            id: "p",
            role: "point",
            point: 1,
            title: "見る",
            image: "shot:web/missing",
            beats: [{ say: "見ます。" }],
          },
          {
            kind: "view",
            id: "r",
            role: "recap",
            title: "まとめ",
            image: "art:read",
            beats: [{ say: "まとめます。" }],
          },
        ],
      };
      const assets = storyboardAssets(root, root, sb);
      const result = parseStoryboard(sb, assets.context);
      expect(result.issues).toContainEqual(
        expect.objectContaining({
          level: "warning",
          message: "イラストがまだありません。video:art を実行してください",
        }),
      );
      expect(result.issues).toContainEqual(
        expect.objectContaining({
          level: "error",
          message: "ショットがありません: shot:web/missing",
        }),
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

it("クリップのJSONと動画の内容をハッシュし、欠けた動画と不正なmarkを知らせる", () => {
  const root = mkdtempSync(join(tmpdir(), "stella-clips-"));
  try {
    mkdirSync(join(root, "clips/web"), { recursive: true });
    const definition = {
      source: "fixture",
      video: "clips/one.mp4",
      width: 1600,
      height: 1000,
      fps: 30,
      duration: 10,
      marks: { open: [2, 4] },
      regions: { top: [10, 10, 100, 100] },
    };
    const json = join(root, "clips/web/action.json");
    writeFileSync(json, JSON.stringify(definition));
    const sb = {
      scenes: [
        { kind: "view", image: "clip:web/action#open", beats: [{ clip: "web/action#open" }] },
      ],
    };
    expect(() => storyboardAssets(root, root, sb)).toThrow(
      "クリップの動画がありません: web/action",
    );
    expect(storyboardAssets(root, root, sb, { allowMissingClips: true }).context.clips).toEqual({});
    writeFileSync(join(root, "clips/one.mp4"), "aaaa");
    writeFileSync(join(root, "clips/two.mp4"), "bbbb");
    for (const file of ["one.mp4", "two.mp4"]) utimesSync(join(root, "clips", file), 100, 100);
    expect(videoContentHash(join(root, "clips/one.mp4"))).not.toBe(
      videoContentHash(join(root, "clips/two.mp4")),
    );
    const first = storyboardAssets(root, root, sb);
    expect(first.images["clip:web/action#open"].regions).toEqual(definition.regions);
    expect(first.context.clips?.["web/action"].marks.open).toEqual([2, 4]);
    writeFileSync(json, JSON.stringify({ ...definition, source: "changed" }));
    expect(storyboardAssets(root, root, sb).hashes).not.toEqual(first.hashes);
    writeFileSync(json, JSON.stringify({ ...definition, video: "clips/two.mp4" }));
    expect(storyboardAssets(root, root, sb).hashes).not.toEqual(first.hashes);
    // 一つのプロセスでは同じ動画を読み直さない。
    const memoized = videoContentHash(join(root, "clips/one.mp4"));
    rmSync(join(root, "clips/one.mp4"));
    expect(videoContentHash(join(root, "clips/one.mp4"))).toBe(memoized);
    for (const marks of [{ open: [4, 4] }, { open: [2, 11] }]) {
      writeFileSync(json, JSON.stringify({ ...definition, video: "clips/two.mp4", marks }));
      expect(() => storyboardAssets(root, root, sb)).toThrow(
        "クリップの定義が不正です: web/action",
      );
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

it("公開生成では使わない素材の不足・不正で他のトピックを止めない", () => {
  const root = mkdtempSync(join(tmpdir(), "stella-unrelated-assets-"));
  try {
    mkdirSync(join(root, "clips/web"), { recursive: true });
    mkdirSync(join(root, "shots/web"), { recursive: true });
    writeFileSync(join(root, "clips/web/unrelated.json"), "not json");
    writeFileSync(join(root, "shots/web/unrelated.json"), "not json");
    writeFileSync(join(root, "shots/web/unrelated.png"), png);
    const result = storyboardAssets(
      root,
      root,
      { scenes: [], boards: {} },
      { onlyReferenced: true },
    );
    expect(result.hashes).toEqual({});
    expect(result.context.clips).toEqual({});
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

it("Windows と POSIX のパスで content 外・変更検知の対象外を拒む", async () => {
  const { posix, win32 } = await import("node:path");
  const { clipVideoPath } = await import("../../src/storyboard-assets.js");
  for (const path of [posix, win32]) {
    const root = path.resolve("content");
    for (const input of [
      "../outside.mp4",
      path.join("..", "outside.mp4"),
      path.resolve("outside.mp4"),
    ])
      expect(() => clipVideoPath(root, input, "fixture", path)).toThrow("content 内");
    for (const input of ["other/screen.mp4", "shots/screen.mp4", "clips/../other.mp4"])
      expect(() => clipVideoPath(root, input, "fixture", path)).toThrow("stages/");
    for (const input of ["stages/other/screen.mp4", "clips/web/action.mp4"])
      expect(clipVideoPath(root, input, "fixture", path)).toBe(path.resolve(root, input));
  }
});

it("web の browser を画像とハッシュに載せ、空の tab と vscode は拒む", () => {
  const root = mkdtempSync(join(tmpdir(), "stella-clip-browser-"));
  try {
    mkdirSync(join(root, "clips/web"), { recursive: true });
    const definition = {
      source: "fixture",
      video: "clips/one.mp4",
      width: 1600,
      height: 1000,
      fps: 30,
      duration: 10,
      marks: { open: [2, 4] },
      regions: { top: [10, 10, 100, 100] },
      browser: { tab: "練習", address: "local/index.html" },
    };
    const json = join(root, "clips/web/action.json");
    writeFileSync(json, JSON.stringify(definition));
    writeFileSync(join(root, "clips/one.mp4"), "aaaa");
    const sb = {
      scenes: [
        { kind: "view", image: "clip:web/action#open", beats: [{ clip: "web/action#open" }] },
      ],
    };
    const first = storyboardAssets(root, root, sb);
    expect(first.context.clips?.["web/action"].browser).toEqual(definition.browser);
    expect(first.images["clip:web/action#open"].browser).toEqual(definition.browser);
    writeFileSync(
      json,
      JSON.stringify({ ...definition, browser: { tab: "別", address: "local/index.html" } }),
    );
    expect(storyboardAssets(root, root, sb).hashes).not.toEqual(first.hashes);
    writeFileSync(
      json,
      JSON.stringify({ ...definition, browser: { tab: "", address: "local/index.html" } }),
    );
    expect(() => storyboardAssets(root, root, sb)).toThrow(
      "キャプチャの browser が不正です: web/action",
    );
    writeFileSync(json, JSON.stringify(definition));
    mkdirSync(join(root, "clips/vscode"), { recursive: true });
    writeFileSync(
      join(root, "clips/vscode/tool.json"),
      JSON.stringify({ ...definition, browser: { tab: "Code", address: "file" } }),
    );
    expect(() => storyboardAssets(root, root, sb)).toThrow(
      "browser は vscode 以外の組に書けます: vscode/tool",
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
