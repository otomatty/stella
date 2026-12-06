import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  applyPolish,
  buildPolishRequest,
  excerptPolishGuide,
  judgeRewrites,
  parsePolishResponse,
  polishResponseSchema,
  sayHash,
  type PolishResponse,
} from "./video-polish.js";
import { parseStoryboard, type BoardStoryboard, type VideoStoryboard } from "./video-storyboard.js";
const sample = JSON.parse(
  readFileSync(new URL("./__fixtures__/board-video.json", import.meta.url), "utf8"),
) as BoardStoryboard;
const fresh = () => structuredClone(sample);
const guide = readFileSync(new URL("../VIDEO_GUIDE.md", import.meta.url), "utf8");
const guideHeadings = [
  "## 何を映すか",
  "## 動画を通して筋を通す",
  "## 書く順番",
  "## レッスン型の動画 (schema 2)",
  "## 読み上げ 1 文 (`beats`) のルール",
];
function responseFor(sb = sample): PolishResponse {
  return {
    summary: "簡潔な台本です。画面と言葉がそろっています。",
    lines: [
      {
        id: `${sb.scenes[0].id}#1`,
        verdict: "cut",
        kinds: [],
        reason: "絵を見れば分かります",
      },
    ],
    missing: [],
    offPoint: [],
  };
}
function rewrite(text: string, sb = fresh()) {
  const response = responseFor(sb);
  response.lines[0] = {
    ...response.lines[0],
    verdict: "rewrite",
    rewrite: text,
    kinds: ["wordy"],
    reason: "短くします",
  };
  return { sb, response, judgments: judgeRewrites(sb, response) };
}
describe("台本校正の要求", () => {
  it("採用したまとめ案と同じ文になる次の案は、前後の空白を除いて拒む", () => {
    const sb = fresh();
    sb.schema = 2;
    sb.summary = ["入力は同じでも出力は変わる", "結果を条件で確かめる"];
    const response = responseFor(sb);
    response.lines = ["同じ入力でも出力は変わる", " 同じ入力でも出力は変わる "].map((text, i) => ({
      id: `summary#${i + 1}`,
      verdict: "rewrite",
      rewrite: text,
      kinds: ["wordy"],
      reason: "短くします",
    }));
    const judgments = judgeRewrites(sb, response);
    expect(judgments.find((j) => j.id === "summary#1")?.accepted).toBe(true);
    expect(judgments.find((j) => j.id === "summary#2")).toMatchObject({
      accepted: false,
      rejection: expect.stringContaining("同じ文"),
    });
    expect(applyPolish(sb, judgments).summary).toEqual([response.lines[0].rewrite, sb.summary[1]]);
    expect(sb.summary).toEqual(["入力は同じでも出力は変わる", "結果を条件で確かめる"]);
  });

  it("不採用のまとめ案は次の案の検証に混ぜない", () => {
    const sb = fresh();
    sb.schema = 2;
    sb.summary = ["入力を確かめる", "結果を確かめる"];
    const response = responseFor(sb);
    response.lines = ["結果を確かめる", "入力を確かめる"].map((text, i) => ({
      id: `summary#${i + 1}`,
      verdict: "rewrite",
      rewrite: text,
      kinds: [],
      reason: "直します",
    }));
    expect(
      judgeRewrites(sb, response)
        .filter((j) => j.id.startsWith("summary#"))
        .every((j) => !j.accepted),
    ).toBe(true);
  });
  it("まとめも推敲・採否・反映・ハッシュの対象にし、重複への書き換えを拒む", () => {
    const sb = fresh();
    sb.schema = 2;
    sb.summary = ["入力は同じでも出力は変わる", "結果を条件で確かめる"];
    const request = buildPolishRequest(sb, "ガイド");
    expect(JSON.parse(request.user).summary).toEqual(
      sb.summary.map((say, i) => ({ id: `summary#${i + 1}`, say })),
    );
    expect(request.system).toContain("新しいことを足していないか");
    const response = responseFor(sb);
    response.lines = [
      {
        id: "summary#1",
        verdict: "rewrite",
        rewrite: "同じ入力でも出力は変わる",
        kinds: ["wordy"],
        reason: "短くします",
      },
    ];
    expect(parsePolishResponse(response, sb).issues).toEqual([]);
    const judgments = judgeRewrites(sb, response);
    expect(judgments.find((line) => line.id === "summary#1")?.accepted).toBe(true);
    const result = applyPolish(sb, judgments);
    expect(result.summary).toEqual(["同じ入力でも出力は変わる", sb.summary[1]]);
    expect(sb.summary[0]).toBe("入力は同じでも出力は変わる");
    expect(sayHash(result)).not.toBe(sayHash(sb));
    response.lines[0].rewrite = sb.summary[1];
    expect(judgeRewrites(sb, response).find((line) => line.id === "summary#1")?.accepted).toBe(
      false,
    );
  });
  it("ガイドの抜粋は冒頭の方針・任意の役割・読み上げを含み、小見出し・効果音を除く", () => {
    const excerpt = excerptPolishGuide(guide);
    expect(excerpt.match(/^## .+$/gm)).toEqual(guideHeadings);
    for (const text of [
      "`leaveOut`",
      "`role` は任意の目印",
      "声に出して読み",
      "ゴールは作る側の目標",
      "CURRICULUM.md",
      "max_tokens",
      "確認の問題を出します",
      "同じリクエスト・値・ファイル名",
      "画面の数値・コード・実際の画面のキャプチャ",
      "同じ図に 1 つ足すだけなら",
      "40 字",
      "くだけた文末",
    ])
      expect(excerpt).toContain(text);
    for (const text of ["####", "### コードのダイアログ", "効果音", "## 素材を作る", "9〜18 場面"])
      expect(excerpt).not.toContain(text);
  });
  it.each(guideHeadings)("ガイドに %s が無ければエラーにする", (heading) => {
    expect(() => excerptPolishGuide(guide.replace(heading, "## 別の見出し"))).toThrow(heading);
  });
  it("効果音の表より後ろに読み上げのルールがあれば残す", () => {
    const updated = guide.replace("## 素材を作る", "- 読み上げの追加ルール\n\n## 素材を作る");
    expect(excerptPolishGuide(updated)).toContain("- 読み上げの追加ルール");
  });
  it("ガイドの抜粋・6観点・制約と、設計・ラベル・各文の動きを渡す", () => {
    const sb = fresh();
    sb.scenes[0].beats[0] = {
      say: "説明します。",
      show: ["read"],
      hide: ["quiz"],
      focus: ["web"],
      pulse: ["vscode"],
      unmark: ["result"],
      mark: [{ on: "result", kind: "check" }],
      travel: { along: ["write-check", "check-submit"] },
      zoom: ["vscode"],
    };
    const excerpt = excerptPolishGuide(guide);
    const request = buildPolishRequest(sb, excerpt);
    expect(request.system).toContain(
      `次のガイドの抜粋に従ってください。\n\n${excerpt}\n\n見る観点:`,
    );
    expect(request.user).not.toContain(guideHeadings[0]);
    expect(request.system).toContain("直す提案がある文だけ");
    for (const term of [
      "unnatural",
      "wordy",
      "written",
      "hard-word",
      "repeats-picture",
      "off-point",
      "意味を変えず",
      "40字",
      "ラベル",
      "同じものを場面によって別の名前",
      "画面のコード・数値と食い違う文",
    ])
      expect(request.system).toContain(term);
    const user = JSON.parse(request.user);
    expect(user.brief).toEqual(sb.brief);
    expect(user.labels).toContain(sb.boards.main.nodes[0].label);
    expect(user.scenes[0]).toMatchObject({ role: sb.scenes[0].role, title: sb.scenes[0].title });
    expect(user.scenes[0].lines[0].id).toBe(`${sb.scenes[0].id}#1`);
    const picture = user.scenes[0].lines[0].picture.join("\n");
    expect(picture).toContain("出す: 読む");
    expect(picture).toContain("たどる: 書く → 確認する → 提出する");
    expect(picture).toContain("印: 結果を読む に check");
    for (const verb of ["隠す:", "強調:", "脈動:", "印を消す:", "寄る:"])
      expect(picture).toContain(verb);
    expect(picture).not.toContain("write-check");
    sb.scenes[0].beats[0].zoom = "all";
    expect(buildPolishRequest(sb, "guide").user).toContain("寄る: 全体");
  });
  it("スキーマはGeminiの大文字型とenumを使う", () => {
    expect(polishResponseSchema.type).toBe("OBJECT");
    expect(polishResponseSchema.properties.lines.items.properties.verdict.enum).toEqual([
      "rewrite",
      "cut",
    ]);
  });
});
describe("校正応答の検証", () => {
  it("提案のあるidだけの応答を受け付ける", () => {
    const response = responseFor();
    expect(parsePolishResponse(response, sample)).toEqual({ response, issues: [] });
  });
  it("空の提案を受け付け、返らないidはkeepとして扱う", () => {
    const response = { ...responseFor(), lines: [] };
    expect(parsePolishResponse(response, sample)).toEqual({ response, issues: [] });
    const judgments = judgeRewrites(sample, response);
    expect(judgments).toHaveLength(sample.scenes.flatMap((s) => s.beats).length);
    expect(judgments.every((j) => j.verdict === "keep" && !j.accepted)).toBe(true);
    expect(applyPolish(sample, judgments)).toEqual(sample);
  });
  it("知らないid・重複id・rewrite欠落を拒む", () => {
    for (const change of [
      (r: PolishResponse) => {
        r.lines[0].id = "unknown#1";
      },
      (r: PolishResponse) => {
        r.lines.push(r.lines[0]);
      },
      (r: PolishResponse) => {
        r.lines[0].verdict = "rewrite";
      },
      (r: PolishResponse) => {
        r.lines[0].verdict = "rewrite";
        r.lines[0].rewrite = " ";
      },
    ]) {
      const response = responseFor();
      change(response);
      const parsed = parsePolishResponse(response, sample);
      expect(parsed.response).toBeUndefined();
      expect(parsed.issues.some((i) => i.level === "error")).toBe(true);
    }
  });
  it("壊れた形・未知のverdictとkindsを拒む", () => {
    for (const json of [
      null,
      [],
      {},
      { ...responseFor(), summary: 1 },
      { ...responseFor(), missing: [1] },
      { ...responseFor(), offPoint: null },
      { ...responseFor(), lines: null },
      ...[
        null,
        { id: "hook#1", verdict: "oops", kinds: ["other"], reason: 2 },
        { ...responseFor().lines[0], verdict: "keep" },
        { ...responseFor().lines[0], rewrite: 12 },
        { ...responseFor().lines[0], kinds: "wordy" },
      ].map((line) => ({ ...responseFor(), lines: [line] })),
    ]) {
      expect(parsePolishResponse(json, sample).response).toBeUndefined();
    }
  });
});
describe("言い換えの採否と反映", () => {
  it("受け入れた文だけを新しい絵コンテに当て、元と並びを保つ", () => {
    const { sb, judgments } = rewrite("学ぶ場所を見てみましょう。");
    const before = JSON.stringify(sb),
      result = applyPolish(sb, judgments);
    expect(judgments[0].accepted).toBe(true);
    expect(result.scenes[0].beats[0].say).toBe("学ぶ場所を見てみましょう。");
    const expected = fresh();
    expected.scenes[0].beats[0].say = "学ぶ場所を見てみましょう。";
    expect(JSON.stringify(result)).toBe(JSON.stringify(expected));
    expect(JSON.stringify(sb)).toBe(before);
  });
  for (const [text, reason] of [
    ["あ".repeat(40) + "。", "40字"],
    ["文です。次です。", "1文"],
    ["括弧（説明）です。", "禁止記号"],
    ["3回です。", "数字"],
    ["３回です。", "数字"],
    ["三回です。", "数字"],
    ["千回です。", "数字"],
    ["APIを使います。", "英字の語"],
    ["Next.jsを使います。", "英字の語"],
  ])
    it(`危険な案を弾く: ${text}`, () => {
      const { sb, judgments } = rewrite(text);
      expect(judgments[0].accepted).toBe(false);
      expect(judgments[0].rejection).toContain(reason);
      expect(applyPolish(sb, judgments)).toEqual(sb);
    });
  it("数字の部分一致や英単語の部分一致では許可しない", () => {
    const sb = fresh();
    sb.brief.goal += "1876回とJavaScript";
    for (const text of ["876回です。", "Javaを使います。"])
      expect(rewrite(text, sb).judgments[0].accepted).toBe(false);
  });
  it("元の文・brief・ラベルにある数字と英字の語は許可する", () => {
    for (const where of ["say", "brief", "label"]) {
      const sb = fresh();
      const source = "１２回と二回とAPIです。";
      if (where === "say") sb.scenes[0].beats[0].say = source;
      if (where === "brief") sb.brief.stuck = source;
      if (where === "label") sb.boards.main.nodes[0].label = "１２ 二 API";
      expect(rewrite("APIで二回と１２回を確認します。", sb).judgments[0].accepted).toBe(true);
    }
  });
  it("別のbeatの数字は許可しない", () => {
    const sb = fresh();
    sb.scenes[0].beats[1].say = "987回です。";
    expect(rewrite("987回を確かめます。", sb).judgments[0].rejection).toContain("数字");
  });
  it("同じ文・speech付き・cutは反映しない", () => {
    expect(rewrite(sample.scenes[0].beats[0].say).judgments[0].rejection).toContain("同じ");
    const sb = fresh();
    sb.scenes[0].beats[0].speech = "よみ";
    expect(rewrite("学ぶ場所を見てみましょう。", sb).judgments[0].rejection).toContain("speech");
    const response = responseFor();
    response.lines[0].verdict = "cut";
    const judged = judgeRewrites(sample, response);
    expect(judged[0].accepted).toBe(false);
    expect(judged[0].rejection).toContain("cut");
    expect(applyPolish(sample, judged)).toEqual(sample);
  });
});
describe("校正の記録", () => {
  it("sayとspeechが変わるとhashが変わり、他の項目には依存しない", () => {
    const sb = fresh(),
      hash = sayHash(sb);
    const swapped = fresh();
    [swapped.scenes[0].id, swapped.scenes[1].id] = [swapped.scenes[1].id, swapped.scenes[0].id];
    expect(sayHash(swapped)).not.toBe(hash);
    sb.polish = { model: "test", sayHash: hash };
    sb.scenes[0].title = "別の題";
    expect(sayHash(sb)).toBe(hash);
    sb.scenes[0].beats[0].speech = "よみ";
    expect(sayHash(sb)).not.toBe(hash);
    delete sb.scenes[0].beats[0].speech;
    sb.scenes[0].beats[0].say = "別の文です。";
    expect(sayHash(sb)).not.toBe(hash);
  });
  it("polishは省略でき、記録の型と必須文字列を検査する", () => {
    const sb = fresh();
    delete sb.polish;
    expect(parseStoryboard(sb).storyboard).toBeDefined();
    sb.polish = { model: "gemini-4-argon", sayHash: sayHash(sb) };
    expect(parseStoryboard(sb).storyboard).toEqual(sb);
    for (const value of [null, {}, { model: "", sayHash: "hash" }, { model: "test", sayHash: 1 }]) {
      const result = parseStoryboard({ ...sb, polish: value });
      expect(result.storyboard).toBeUndefined();
      expect(result.issues.some((i) => i.path.startsWith("polish"))).toBe(true);
    }
  });
});

it("概念図の札をノードのラベルと値で説明する", () => {
  const s = fresh();
  s.scenes[0].beats[0].tag = { read: "3件" };
  s.scenes[0].beats[0].untag = ["write"];
  const { scenes } = JSON.parse(buildPolishRequest(s, "").user);
  expect(scenes[0].lines[0].picture).toEqual(
    expect.arrayContaining(["札: 読む=3件", "札を外す: 書く"]),
  );
});

it("用語の表示を絵の説明に含める", () => {
  const sb = fresh();
  sb.schema = 2;
  sb.scenes[0].beats[0].term = { text: "引数" };
  const { scenes } = JSON.parse(buildPolishRequest(sb, "").user);
  expect(scenes[0].lines[0].picture).toContain("用語の表示: 引数");
});

it("ダイアログの見出しを絵の説明に含める", () => {
  const sb = fresh();
  sb.schema = 2;
  sb.scenes[0].beats[0].dialog = { title: "完成したコード", code: ["const value = 1;"] };
  const { scenes } = JSON.parse(buildPolishRequest(sb, "").user);
  expect(scenes[0].lines[0].picture).toContain("ダイアログ: 完成したコード");
});

it("schema 2 の pulse は続く強調として説明し、空なら外す", () => {
  const sb = fresh();
  sb.schema = 2;
  sb.scenes[0].beats[0] = {
    say: "説明します。",
    show: ["read"],
    pulse: ["vscode", "web"],
  };
  const picture = JSON.parse(buildPolishRequest(sb, "").user).scenes[0].lines[0]
    .picture as string[];
  expect(picture).toContain("強調 (続く): VS Code、Web");
  expect(picture.join("\n")).not.toContain("脈動");
  sb.scenes[0].beats[0].pulse = [];
  const cleared = JSON.parse(buildPolishRequest(sb, "").user).scenes[0].lines[0]
    .picture as string[];
  expect(cleared).toContain("強調を外す");
  expect(cleared.join("\n")).not.toContain("脈動");
});

it("コード場面の figure.pulse も強調の説明を足す", () => {
  const kept = {
    say: "価格を見ます。",
    figure: { show: ["read"], focus: ["quiz"], pulse: ["read"] },
  };
  const cleared = { say: "強調を外します。", figure: { pulse: [] as string[] } };
  const storyboard: VideoStoryboard = {
    schema: 2,
    brief: sample.brief,
    boards: { main: sample.boards.main },
    scenes: [
      {
        id: "names",
        kind: "code",
        role: "syntax",
        title: "名前",
        code: ["const price = 1;"],
        panel: { kind: "figure", board: "main" },
        beats: [kept, cleared],
      },
    ],
  };
  const lines = JSON.parse(buildPolishRequest(storyboard, "").user).scenes[0].lines as {
    picture: string[];
  }[];
  expect(lines[0].picture).toEqual([JSON.stringify(kept), "強調: 知識問題", "強調 (続く): 読む"]);
  expect(lines[1].picture).toEqual([JSON.stringify(cleared), "強調を外す"]);
  const schema1: VideoStoryboard = { ...storyboard, schema: 1 };
  const plain = JSON.parse(buildPolishRequest(schema1, "").user).scenes[0].lines[0].picture;
  expect(plain).toBe(JSON.stringify(kept));
});

it("コードの色分けを校正の絵の説明に足す", () => {
  const beat = {
    say: "書き方を色分けします。",
    classify: {
      fixed: [
        { line: 0, text: "function" },
        { line: 0, text: "return" },
      ],
      free: [{ line: 0, text: "addShipping" }],
    },
  };
  const sb: VideoStoryboard = {
    schema: 2,
    brief: sample.brief,
    scenes: [
      {
        id: "shipping",
        kind: "code",
        role: "syntax",
        title: "送料を足す",
        code: ["function addShipping() { return 1; }"],
        show: true,
        beats: [beat],
      },
    ],
  };
  expect(JSON.parse(buildPolishRequest(sb, "").user).scenes[0].lines[0].picture).toEqual([
    JSON.stringify(beat),
    "色分け: 決まっている書き方 = function、return ／ 自分で決めるところ = addShipping",
  ]);
});
