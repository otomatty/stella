import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";
import { viewChrome } from "../../src/view-chrome.js";
import { viewFrame, type ViewImage } from "../../src/scene-view.js";
import { sceneTimelines, viewTransition } from "../../src/scene-timeline.js";
import { sceneSfxCues } from "../../src/scene-sfx.js";
import {
  storyboardStates,
  type VideoStoryboard,
  type ViewScene,
} from "../../src/video-storyboard.js";
import { storyboardAssets } from "./storyboard-assets.js";
import { sceneHtml, type ScenePageWindow } from "./scene-html.js";

const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j9VQAAAAASUVORK5CYII=",
  "base64",
);
const browser = { tab: "Claude", address: "claude.ai" };
const images: Record<string, ViewImage> = Object.fromEntries(
  [
    ["claude", browser],
    ["claude-code", undefined],
    ["web", undefined],
    ["vscode", undefined],
  ].map(([group, browser]) => [
    `shot:${group}/one`,
    {
      width: 1600,
      height: 1000,
      regions: {},
      url: "file:///one.png",
      ...(browser ? { browser } : {}),
    },
  ]),
) as Record<string, ViewImage>;

describe("キャプチャの枠", () => {
  it("ショットとクリップの browser を任意の組から読み、vscode と不正値を拒む", () => {
    const root = mkdtempSync(join(tmpdir(), "stella-capture-"));
    try {
      for (const group of ["claude", "claude-code", "web", "vscode"]) {
        mkdirSync(join(root, "shots", group), { recursive: true });
        writeFileSync(join(root, "shots", group, "one.png"), png);
        writeFileSync(
          join(root, "shots", group, "one.json"),
          JSON.stringify({
            width: 1,
            height: 1,
            regions: { prompt: [0, 0, 1, 1] },
            ...(group === "claude" ? { browser } : {}),
          }),
        );
      }
      mkdirSync(join(root, "clips/claude-console"), { recursive: true });
      writeFileSync(join(root, "clips/claude-console/one.mp4"), "fixture");
      writeFileSync(
        join(root, "clips/claude-console/one.json"),
        JSON.stringify({
          video: "clips/claude-console/one.mp4",
          width: 1,
          height: 1,
          fps: 30,
          duration: 2,
          marks: { open: [0, 1] },
          regions: {},
          browser,
        }),
      );
      const scenes = [...Object.keys(images), "clip:claude-console/one#open"].map((image) => ({
        kind: "view",
        image,
        beats: [],
      }));
      const assets = storyboardAssets(root, root, { scenes });
      expect(assets.images["shot:claude/one"].browser).toEqual(browser);
      expect(assets.images["clip:claude-console/one#open"].browser).toEqual(browser);
      expect(assets.images["shot:claude/one"].regions.prompt).toEqual([0, 0, 1, 1]);
      for (const tab of ["Claude", "x".repeat(20)]) {
        writeFileSync(
          join(root, "shots/claude/one.json"),
          JSON.stringify({ width: 1, height: 1, regions: {}, browser: { ...browser, tab } }),
        );
        expect(
          storyboardAssets(root, root, { scenes }).images["shot:claude/one"].browser?.tab,
        ).toBe(tab);
      }
      writeFileSync(
        join(root, "shots/claude/one.json"),
        JSON.stringify({
          width: 1,
          height: 1,
          regions: {},
          browser: { ...browser, tab: "x".repeat(21) },
        }),
      );
      expect(() => storyboardAssets(root, root, { scenes })).toThrow("browser が不正");
      writeFileSync(
        join(root, "shots/claude/one.json"),
        JSON.stringify({ width: 1, height: 1, regions: {}, browser }),
      );
      writeFileSync(
        join(root, "shots/vscode/one.json"),
        JSON.stringify({ width: 1, height: 1, regions: {}, browser }),
      );
      expect(() => storyboardAssets(root, root, { scenes })).toThrow("vscode 以外");
      writeFileSync(
        join(root, "shots/vscode/one.json"),
        JSON.stringify({ width: 1, height: 1, regions: {} }),
      );
      writeFileSync(
        join(root, "shots/claude/one.json"),
        JSON.stringify({ width: 1, height: 1, regions: {}, browser: { ...browser, tab: "" } }),
      );
      expect(() => storyboardAssets(root, root, { scenes })).toThrow("browser が不正");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it.each([
    ["claude", "web"],
    ["claude-code", "plain"],
    ["web", "web"],
    ["vscode", "vscode"],
  ] as const)("%s は %s の枠で描く", async (group, expected) => {
    const image = `shot:${group}/one`;
    expect(viewChrome(image, images)).toBe(expected);
    const scene: ViewScene = {
      kind: "view",
      id: "s",
      title: "画面",
      image,
      beats: [{ say: "見ます。" }],
    };
    const sb: VideoStoryboard = {
      schema: 2,
      brief: { goal: "", stuck: "", points: [], leaveOut: [] },
      scenes: [scene],
    };
    const state = storyboardStates(sb)[0];
    if (state.kind !== "view") throw new Error("view");
    const [timing] = sceneTimelines([scene], [[2]], {}, 2, images);
    const html = sceneHtml({
      schema: 2,
      scene,
      state,
      timing,
      images,
      index: 0,
      total: 1,
      board: { cols: 1, rows: 1, nodes: [] },
    });
    const surface = { innerHTML: "" },
      white = { style: {} };
    const window = {} as ScenePageWindow;
    runInNewContext(/<script>([\s\S]*)<\/script>/.exec(html)?.[1] ?? "", {
      window,
      document: {
        getElementById: (id: string) => (id === "surface" ? surface : white),
        querySelectorAll: () => [],
      },
    });
    await window.__setTime(2);
    expect(surface.innerHTML.includes('data-browser-chrome="true"')).toBe(expected === "web");
    expect(surface.innerHTML.includes('data-caption-buttons="vscode"')).toBe(expected === "vscode");
    if (group === "claude") {
      expect(surface.innerHTML).toContain("claude.ai");
      expect(surface.innerHTML).toContain("Claude");
      expect(surface.innerHTML).not.toContain("STELLA");
    }
    if (group === "web") expect(surface.innerHTML).toContain("stella.saedgewell.workers.dev");
    const frame = viewFrame({ state, timing, images }, 2);
    expect(frame.box).toEqual(
      viewFrame(
        {
          state: {
            ...state,
            start: { ...state.start, image: `shot:${expected === "web" ? "web" : "vscode"}/one` },
            beats: state.beats.map((b) => ({
              ...b,
              after: { ...b.after, image: `shot:${expected === "web" ? "web" : "vscode"}/one` },
            })),
          },
          timing,
          images,
        },
        2,
      ).box,
    );
  });

  it("枠の種類で切り替え・読み上げの待ち・効果音をそろえる", () => {
    expect(viewTransition("shot:claude/one", "shot:web/one", images)).toBe(0.4);
    expect(viewTransition("shot:claude/one", "shot:claude-code/one", images)).toBe(1);
    expect(viewTransition("shot:web/one", "shot:vscode/one", images)).toBe(1);
    const scene: ViewScene = {
      kind: "view",
      id: "s",
      title: "切替",
      image: "shot:claude/one",
      beats: [{ say: "開きます。", image: "shot:claude-code/one" }],
    };
    const [timing] = sceneTimelines([scene], [[2]], {}, 2, images);
    expect(timing.beats[0].speechStart).toBeCloseTo(timing.beats[0].start + 0.4);
    expect(sceneSfxCues(scene, timing, undefined, 2, undefined, images)).toContainEqual({
      kind: "switch",
      at: timing.beats[0].start,
    });
  });
});
