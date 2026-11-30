import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, expect, it } from "vitest";
import type { VideoStoryboard } from "../../src/video-storyboard.js";
import { checkVideoWording } from "./video-wording.js";

const topics: string[] = [];
function topic() {
  const dir = mkdtempSync(join(tmpdir(), "video-wording-"));
  topics.push(dir);
  return dir;
}
afterEach(() => {
  for (const dir of topics.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function storyboard(schema: 1 | 2 = 2): VideoStoryboard {
  return {
    schema,
    brief: { goal: "新しい版", stuck: "古い版", points: ["版の番号"], leaveOut: ["新版"] },
    polish: { model: "旧版", sayHash: "版" },
    boards: { main: { cols: 1, rows: 1, nodes: [{ id: "n", label: "名前", at: [0, 0] }] } },
    scenes: [
      {
        id: "example",
        board: "main",
        title: "名前を確認する",
        sources: [{ ref: "新版の資料", quote: "新しい版を使う" }],
        beats: [{ say: "名前を確認します。", show: ["n"] }],
      },
    ],
  };
}

it.each([1, 2] as const)(
  "schema %i の読み上げ・題・用語・図の文字を項目ごとに指摘する",
  (schema) => {
    const sb = storyboard(schema);
    sb.boards = {
      main: {
        cols: 3,
        rows: 1,
        nodes: [{ id: "n", label: "新しい版", at: [0, 0] }],
        zones: [{ id: "z", label: "古い版", cells: [0, 0, 1, 1] }],
        links: [{ id: "l", from: "n", to: "n", label: "版の番号" }],
      },
    };
    sb.scenes = [
      {
        id: "example",
        board: "main",
        title: "版を上げる",
        beats: [
          {
            say: "新しい版です。",
            speech: "古い版です。",
            term: { text: "新版", note: "固定した版", ruby: "版" },
            tag: { n: "最新版" },
            dialog: { title: "版の指定", code: ['model = "新版"'] },
          },
        ],
      },
    ];
    const issues = checkVideoWording(topic(), sb);
    expect(issues.map((i) => i.path)).toEqual([
      "boards.main (scenes: example).nodes[0].label",
      "boards.main (scenes: example).zones[0].label",
      "boards.main (scenes: example).links[0].label",
      "scenes.example.title",
      "scenes.example.beats[0].say",
      "scenes.example.beats[0].speech",
      "scenes.example.beats[0].term.text",
      "scenes.example.beats[0].term.note",
      "scenes.example.beats[0].term.ruby",
      "scenes.example.beats[0].dialog.title",
      "scenes.example.beats[0].dialog.code[0]",
      "scenes.example.beats[0].tag.n",
    ]);
    expect(issues.every((i) => i.level === "warning")).toBe(true);
  },
);

it("画面の札とコード・注記・値・数直線・横の図を検査する", () => {
  const sb = storyboard();
  sb.scenes = [
    {
      kind: "view",
      id: "screen",
      title: "画面",
      image: "shot:sample",
      beats: [{ say: "確認します。", label: [{ at: "region", text: "新版" }] }],
    },
    {
      kind: "code",
      id: "code",
      title: "コード",
      code: ['const model = "新版";'],
      panel: { kind: "calls", rows: [{ call: "新版", result: "新版", note: "新版" }] },
      beats: [
        {
          say: "確認します。",
          part: { line: 0, text: "新版", note: "新版", nth: 2 },
          classify: { fixed: [{ line: 0, text: "新版" }] },
          set: { model: "新版" },
          calc: { on: "model", expr: "新版", result: "新版" },
          plot: { at: 0, label: "新版" },
          snap: { to: 1, label: "新版" },
          figure: { tag: { n: "新版" } },
        },
      ],
    },
    ...(["values", "numberLine"] as const).map((kind) => ({
      kind: "code" as const,
      id: kind,
      title: "値",
      code: ["x"],
      panel: { kind, from: 0, to: 1, items: ["新版"] },
      beats: [{ say: "確認します。" }],
    })),
  ];
  expect(checkVideoWording(topic(), sb).map((i) => i.path)).toEqual([
    "scenes.screen.beats[0].label[0].text",
    "scenes.code.code[0]",
    "scenes.code.panel.rows[0].call",
    "scenes.code.panel.rows[0].result",
    "scenes.code.panel.rows[0].note",
    "scenes.code.beats[0].part.text",
    "scenes.code.beats[0].part.note",
    "scenes.code.beats[0].classify.fixed[0].text",
    "scenes.code.beats[0].set.model",
    "scenes.code.beats[0].calc.expr",
    "scenes.code.beats[0].calc.result",
    "scenes.code.beats[0].plot.label",
    "scenes.code.beats[0].snap.label",
    "scenes.code.beats[0].figure.tag.n",
    "scenes.values.panel.items[0]",
    "scenes.numberLine.panel.items[0]",
  ]);
});

it("summary を含め、summary があると全項目が error になる", () => {
  const sb = storyboard();
  sb.scenes[0].beats[0].say = "新版を使います。";
  const dir = topic();
  mkdirSync(join(dir, "motions"));
  writeFileSync(join(dir, "motions/main.tsx"), "export default () => <div>新版</div>;");
  expect(checkVideoWording(dir, sb).map((i) => i.level)).toEqual(["warning", "warning"]);
  sb.summary = ["固定した版を指す", "新しい版に変える"];
  expect(checkVideoWording(dir, sb).map((i) => [i.path, i.level])).toEqual([
    ["summary[0]", "error"],
    ["summary[1]", "error"],
    ["scenes.example.beats[0].say", "error"],
    ["motions/main.tsx", "error"],
  ]);
});

it("除外する熟語だけなら通し、同じ文字列に残る版は一度だけ指摘する", () => {
  const sb = storyboard();
  const dir = topic();
  sb.scenes[0].beats[0].say = "出版社・版画・版権・図版・版元・絶版・活版・木版・製版・版下・版面";
  expect(checkVideoWording(dir, sb)).toEqual([]);
  sb.scenes[0].beats[0].say = "出版社の新しい版と古い版";
  expect(checkVideoWording(dir, sb)).toEqual([
    {
      level: "warning",
      path: "scenes.example.beats[0].say",
      message: "「版」は「バージョン」と書いてください: 出版社の新しい版と古い版",
    },
  ]);
});

it("制作メモ・引用・polish・素材の識別子を対象にしない", () => {
  const sb = storyboard();
  sb.art = { example: { prompt: "出版の新版を描く" } };
  sb.scenes[0].id = "新版";
  expect(checkVideoWording(topic(), sb)).toEqual([]);
});

it("ローカル motion の JSX・文字列・テンプレートと lib を読み、コメント・import は除く", () => {
  const dir = topic();
  mkdirSync(join(dir, "motions/lib"), { recursive: true });
  writeFileSync(
    join(dir, "motions/main.tsx"),
    [
      'import { X } from "新版";',
      '// "版の番号"',
      "/* <div>古い版</div> */",
      'const labels = ["新版", "新版", `固定した版`];',
      "export default () => <div>新しい版<X /></div>;",
    ].join("\n"),
  );
  writeFileSync(join(dir, "motions/lib/labels.ts"), 'export const label = "出版社の新しい版";');
  writeFileSync(join(dir, "outside.tsx"), "export default () => <div>新版</div>;");
  const issues = checkVideoWording(dir, storyboard());
  expect(issues.map((i) => i.path)).toEqual([
    "motions/lib/labels.ts",
    "motions/main.tsx",
    "motions/main.tsx",
    "motions/main.tsx",
  ]);
  expect(issues.map((i) => i.message.split(": ")[1])).toEqual([
    "出版社の新しい版",
    "新版",
    "固定した版",
    "新しい版",
  ]);
});

it("長い文字列でも該当箇所の前後を約20字で示す", () => {
  const sb = storyboard();
  sb.scenes[0].beats[0].say = `${"あ".repeat(30)}版${"い".repeat(30)}`;
  expect(checkVideoWording(topic(), sb)[0].message).toBe(
    `「版」は「バージョン」と書いてください: …${"あ".repeat(10)}版${"い".repeat(10)}…`,
  );
});
