import { describe, expect, it } from "vitest";
import {
  codeFrame,
  codeLineWidth,
  codeSceneState,
  validateCodeScene,
  type CodeScene,
} from "./scene-code.js";
import { sceneTimelines } from "./scene-timeline.js";
const sample = (): CodeScene => ({
  kind: "code",
  id: "names",
  role: "point",
  point: 1,
  title: "名前と値",
  code: ["// 価格を作る", "const price = 1200;", "// 合計を作る", "const total = price + 500;"],
  panel: { kind: "values", items: ["price", "total"] },
  beats: [
    { say: "価格に名前を付けます。", type: [0, 1], set: { price: "1200" } },
    { say: "価格を確かめます。", focus: [1], part: { line: 1, text: "=" } },
    {
      say: "送料を足します。",
      type: [2, 3],
      calc: { on: "total", expr: "1200 + 500", result: "1700" },
    },
    { say: "誤りを示します。", mark: [{ line: 3, kind: "cross" }], set: { price: "980" } },
    { say: "誤りを消します。", clear: [3] },
  ],
});
describe("コードの状態とコマ", () => {
  it("値と印を引き継ぎ、clearで行と印を消す。場面間では初期化する", () => {
    const scene = sample(),
      original = structuredClone(scene),
      state = codeSceneState(scene);
    expect(state.start).toEqual({ visible: [], values: {}, rows: [], marks: {} });
    expect(state.beats[2].after.values).toEqual({ price: "1200", total: "1700" });
    expect(state.beats[3].after.marks).toEqual({ 3: "cross" });
    expect(state.end).toMatchObject({
      visible: [0, 1, 2],
      marks: {},
      values: { price: "980", total: "1700" },
    });
    expect(scene).toEqual(original);
    expect(codeSceneState(scene).start.values).toEqual({});
  });
  it("showはコードだけを最初から出す", () => {
    const scene = { ...sample(), show: true };
    expect(codeSceneState(scene).start).toEqual({
      visible: [0, 1, 2, 3],
      values: {},
      rows: [],
      marks: {},
    });
  });
  it("文字数に比例して順に打ち、短い音声でも7割で完了する", () => {
    const scene = sample();
    scene.code = ["ab😀", "123456789"];
    scene.beats = [{ say: "書きます。", type: [0, 1] }];
    const timing = sceneTimelines([scene], [[0.4]])[0],
      state = codeSceneState(scene),
      start = timing.beats[0].start;
    const at = (elapsed: number) =>
      codeFrame(scene, state, timing, start + elapsed).lines.map((l) => l.text);
    expect(at(-0.1)).toEqual(["", ""]);
    expect(at(0)).toEqual(["", ""]);
    expect(at(0.14)).toEqual(["ab😀", "123"]);
    expect(at(0.281)).toEqual(scene.code);
    expect(at(0.07)[0]).toBe("ab😀");
  });
  it("強調は次の文で解け、計算は式のあと結果を出す。任意の時刻へ戻れる", () => {
    const scene = sample(),
      timing = sceneTimelines([scene], [[4, 4, 4, 4, 4]])[0],
      state = codeSceneState(scene);
    const at = (i: number, elapsed: number) =>
      codeFrame(scene, state, timing, timing.beats[i].start + elapsed);
    expect(at(1, 1).lines[0].opacity).toBe(0.38);
    expect(at(1, 1).part).toEqual({ line: 1, text: "=" });
    expect(at(2, 0).resultProgress).toBe(0);
    expect(at(2, 0).calc?.expr).toBe("1200 + 500");
    expect(at(2, 1.2).resultProgress).toBe(1);
    expect(at(2, 1.2).lines.every((l) => l.opacity === 1)).toBe(true);
    expect(at(3, 0.1).oldValues.price).toBe("1200");
    expect(at(3, 1).values.price).toBe("980");
    expect(at(0, 0).values.total).toBeUndefined();
  });
  it("callsの行を追加順に引き継ぐ", () => {
    const scene: CodeScene = {
      ...sample(),
      panel: { kind: "calls", rows: [{ call: "addTax(980)", result: "1078" }] },
      beats: [{ say: "結果を見ます。", row: [0] }],
    };
    expect(codeSceneState(scene).end.rows).toEqual([0]);
  });
  it("注目行の切り替えと解除を文の開始から0.3秒でフェードする", () => {
    const scene: CodeScene = {
      ...sample(),
      show: true,
      beats: [
        { say: "価格を見ます。", focus: [1] },
        { say: "合計を見ます。", focus: [3] },
        { say: "同じ行を見ます。", focus: [3] },
        { say: "全体に戻ります。" },
      ],
    };
    const original = structuredClone(scene);
    const state = codeSceneState(scene);
    const timing = sceneTimelines([scene], [[2, 2, 2, 2]])[0];
    const at = (index: number, elapsed: number) =>
      codeFrame(scene, state, timing, timing.beats[index].start + elapsed).lines.map(
        (line) => line.opacity,
      );
    expect(at(0, -0.1)).toEqual([1, 1, 1, 1]);
    expect(at(0, 0)).toEqual([1, 1, 1, 1]);
    expect(at(0, 0.001)[0]).toBeGreaterThan(0.99);
    expect(at(0, 0.001)[0]).toBeLessThan(1);
    expect(at(0, 0.15)[0]).toBeCloseTo(1 + (0.38 - 1) * 0.875);
    expect(at(0, 0.3)).toEqual([0.38, 1, 0.38, 0.38]);
    expect(at(1, 0)).toEqual([0.38, 1, 0.38, 0.38]);
    expect(at(1, 0.001)[3]).toBeGreaterThan(0.38);
    expect(at(1, 0.001)[3]).toBeLessThan(0.39);
    expect(at(1, 0.3)).toEqual([0.38, 0.38, 0.38, 1]);
    for (const elapsed of [0, 0.001, 0.15, 0.3, 1])
      expect(at(2, elapsed)).toEqual([0.38, 0.38, 0.38, 1]);
    expect(at(3, 0)).toEqual([0.38, 0.38, 0.38, 1]);
    expect(at(3, 0.001)[0]).toBeLessThan(0.39);
    expect(at(3, 0.3)).toEqual([1, 1, 1, 1]);
    // 後ろを描いたあとも、同じ時刻なら同じ値を返す。
    expect(at(0, 0.15)[0]).toBeCloseTo(1 + (0.38 - 1) * 0.875);
    expect(scene).toEqual(original);
  });
  it("全角換算はUnicode文字単位で数える", () => {
    expect(codeLineWidth("abcあ😀")).toBe(3.5);
  });
});

describe("下線を引く一致の番号", () => {
  const sceneWith = (nth?: number): CodeScene => ({
    kind: "code",
    id: "part",
    title: "プロパティ名と値",
    show: true,
    code: ["return { title: title, pages: pages };"],
    beats: [{ say: "値を見ます。", part: { line: 0, text: "title", nth } }],
  });

  it.each([undefined, 1, 2])("nth=%s を受け付けてコマに残す", (nth) => {
    const scene = sceneWith(nth);
    expect(validateCodeScene({ ...scene }, "scene", 2)).toEqual([]);
    const timing = sceneTimelines([scene], [[2]], undefined, 2)[0];
    expect(codeFrame(scene, codeSceneState(scene), timing, timing.beats[0].end).part).toEqual(
      scene.beats[0].part,
    );
  });

  it.each([0, -1, 1.5, NaN, Infinity, "2", null])("不正な nth=%s を拒む", (nth) => {
    const scene = {
      ...sceneWith(),
      beats: [{ say: "値を見ます。", part: { line: 0, text: "title", nth } }],
    };
    expect(validateCodeScene(scene, "scene", 2)).toContainEqual({
      level: "error",
      path: "scene.beats[0].part.nth",
      message: "1以上の整数にしてください",
    });
  });

  it("一致が足りないときは text の位置で指摘する", () => {
    expect(validateCodeScene({ ...sceneWith(3) }, "scene", 2)).toContainEqual({
      level: "error",
      path: "scene.beats[0].part.text",
      message: "行に3個目の一致がありません",
    });
  });

  it("重なる一致は数えず、省略時の不一致は従来の文言で指摘する", () => {
    const scene = sceneWith(2);
    scene.beats[0].part = { line: 0, text: "aa", nth: 2 };
    scene.code = ["aaaa"];
    expect(validateCodeScene({ ...scene }, "scene", 2)).toEqual([]);
    scene.code = ["aaa"];
    expect(validateCodeScene({ ...scene }, "scene", 2)).toContainEqual(
      expect.objectContaining({ message: "行に2個目の一致がありません" }),
    );
    scene.beats[0].part = { line: 0, text: "title" };
    expect(validateCodeScene({ ...scene }, "scene", 2)).toContainEqual(
      expect.objectContaining({ message: "行に存在する部分を指定してください" }),
    );
  });

  it("nth だけの切り替えも動きとして扱う", () => {
    const scene = sceneWith(1);
    scene.beats.push({ say: "右の値を見ます。", part: { line: 0, text: "title", nth: 2 } });
    expect(validateCodeScene({ ...scene }, "scene", 2)).toEqual([]);
  });
});

const numberLine = (): CodeScene => ({
  kind: "code",
  id: "floor",
  role: "point",
  point: 1,
  title: "切り捨て",
  code: ["const points = Math.floor(19.8);"],
  panel: { kind: "numberLine", from: 18, to: 21, items: ["points"] },
  beats: [
    { say: "点を置きます。", type: [0], plot: { at: 19.8, label: "19.8" } },
    { say: "間にあります。", range: [19, 20] },
    { say: "切り捨てます。", snap: { to: 19, label: "切り捨て" } },
    {
      say: "二十ではありません。",
      tick: [
        { at: 20, kind: "cross" },
        { at: 19, kind: "check" },
      ],
    },
    { say: "値を入れます。", set: { points: "19" } },
    { say: "計算します。", calc: { on: "points", expr: "19 + 1", result: "20" } },
  ],
});
describe("数直線", () => {
  it("点・区間・矢印・目盛りの印を引き継ぎ、時刻を戻して再現する", () => {
    const scene = numberLine(),
      original = structuredClone(scene);
    expect(validateCodeScene(scene as unknown as Record<string, unknown>, "scene")).toEqual([]);
    const state = codeSceneState(scene),
      timing = sceneTimelines([scene], [[3, 3, 3, 3, 3, 3]])[0];
    const at = (i: number, elapsed: number) =>
      codeFrame(scene, state, timing, timing.beats[i].start + elapsed);
    expect(at(0, 0).numberLine?.opacity).toBe(0);
    expect(at(0, 0.4).numberLine?.opacity).toBe(1);
    expect(at(2, 0).numberLine?.point?.at).toBe(19.8);
    expect(at(2, 0.5).numberLine?.point?.at).toBeGreaterThan(19);
    expect(at(2, 0.5).numberLine?.point?.at).toBeLessThan(19.8);
    expect(at(2, 1).numberLine?.point?.at).toBe(19);
    expect(at(5, 1).numberLine).toMatchObject({
      range: [19, 20],
      arrow: { from: 19.8, to: 19 },
      ticks: { 19: "check", 20: "cross" },
    });
    expect(at(5, 1).values.points).toBe("20");
    expect(at(0, 1).numberLine?.arrow).toBeUndefined();
    expect(scene).toEqual(original);
  });
  it.each([
    { from: 20, to: 20 },
    { from: 21, to: 18 },
    { from: 0, to: 8 },
    { from: 18.5, to: 21 },
    { from: 18, to: Infinity },
  ])("不正な範囲 %j を拒む", (bounds) => {
    const scene = numberLine();
    scene.panel = { kind: "numberLine", ...bounds };
    expect(
      validateCodeScene(scene as unknown as Record<string, unknown>, "scene").length,
    ).toBeGreaterThan(0);
  });
  it.each([
    { plot: { at: 22, label: "22" } },
    { plot: { at: NaN, label: "数" } },
    { range: [17, 20] },
    { range: [19.5, 20] },
    { range: [20, 19] },
    { range: [19] },
    { snap: { to: 22, label: "移動" } },
    { snap: { to: 19.5, label: "移動" } },
    { tick: [{ at: 22, kind: "cross" }] },
    { tick: [{ at: 19.5, kind: "check" }] },
    { tick: [{ at: 20, kind: "unknown" }] },
    { plot: null },
    { snap: null },
    { tick: [null] },
  ])("不正な動き %j を拒む", (action) => {
    const scene = numberLine();
    Object.assign(scene.beats[1], action);
    expect(
      validateCodeScene(scene as unknown as Record<string, unknown>, "scene").length,
    ).toBeGreaterThan(0);
  });
  it("前の文にplotが必要で、ほかのパネルでは4種類の動きを使えない", () => {
    const scene = numberLine();
    scene.beats = [
      { say: "移動します。", plot: { at: 19.8, label: "19.8" }, snap: { to: 19, label: "移動" } },
    ];
    expect(
      validateCodeScene(scene as unknown as Record<string, unknown>, "scene").some((i) =>
        i.path.endsWith("snap"),
      ),
    ).toBe(true);
    for (const panel of [
      undefined,
      { kind: "values", items: ["points"] },
      { kind: "calls", rows: [] },
    ]) {
      const other = { ...numberLine(), panel };
      const issues = validateCodeScene(other, "scene");
      for (const key of ["plot", "range", "snap", "tick"])
        expect(issues.some((i) => i.path.endsWith(key))).toBe(true);
    }
  });
  it("値の箱は省略でき、2個・8個の目盛りと負の数も使える", () => {
    for (const to of [-2, 4]) {
      const scene = {
        ...numberLine(),
        panel: { kind: "numberLine", from: -3, to },
        beats: [{ say: "点を置きます。", plot: { at: -2.8, label: "負の数" } }],
      };
      expect(validateCodeScene(scene, "scene")).toEqual([]);
    }
  });
});

describe("コードの色分け", () => {
  const fixed = { line: 0, text: "number" };
  const free = { line: 0, text: "x" };
  const sceneWith = (beats: CodeScene["beats"]): CodeScene => ({
    kind: "code",
    id: "classify",
    role: "syntax",
    title: "色分け",
    code: ["x: number = 1 as number", "return x;"],
    show: [0],
    beats,
  });

  it("色分けだけでも動きになり、同じ文で打つ行にも指定できる", () => {
    const scene = sceneWith([
      { say: "型を見ます。", classify: { fixed: [fixed] } },
      { say: "名前を見ます。", type: [1], classify: { free: [free, { ...free, line: 1 }] } },
    ]);
    expect(validateCodeScene({ ...scene }, "scene", 2)).toEqual([]);
    expect(validateCodeScene({ ...scene }, "scene", 1)).toContainEqual(
      expect.objectContaining({
        path: "scene.beats[0].classify",
        message: expect.stringContaining("schema 2"),
      }),
    );
  });

  it.each([
    [{ fixed: [{ ...fixed, line: 2 }] }, "fixed[0].line", "存在する行"],
    [{ free: [{ ...free, line: 1 }] }, "free[0].line", "出ている行"],
    [{ fixed: [{ ...fixed, text: "string" }] }, "fixed[0].text", "行に存在する部分"],
    [{ fixed: [{ ...fixed, text: "" }] }, "fixed[0].text", "空でない"],
    [{ fixed: [{ ...fixed, text: "number\u2028" }] }, "fixed[0].text", "1行"],
    [{ fixed: [] }, "fixed", "1〜12個"],
    [{ free: Array.from({ length: 13 }, () => free) }, "free", "1〜12個"],
    [{ fixed: [fixed], free: [{ ...free, text: "as number" }] }, "free[0].text", "同じ文字"],
    [{ other: [fixed] }, "", "fixed・free"],
    [null, "", "オブジェクト"],
  ])("不正な色分け %j を拒む", (classify, suffix, message) => {
    const scene = {
      ...sceneWith([]),
      beats: [{ say: "色分けします。", classify }],
    };
    expect(validateCodeScene({ ...scene }, "scene", 2)).toContainEqual(
      expect.objectContaining({
        path: `scene.beats[0].classify${suffix ? `.${suffix}` : ""}`,
        message: expect.stringContaining(message),
      }),
    );
  });

  it("色を積み重ね、上書きし、行を消したときに捨てる", () => {
    const scene = sceneWith([
      { say: "型を見ます。", classify: { fixed: [fixed] } },
      { say: "名前を見ます。", classify: { free: [free] } },
      { say: "後ろの型の色を変えます。", classify: { free: [{ ...fixed, text: "as number" }] } },
      { say: "行を消します。", clear: [0] },
      { say: "もう一度書きます。", type: [0] },
    ]);
    expect(validateCodeScene({ ...scene }, "scene", 2)).toEqual([]);
    const state = codeSceneState(scene);
    const [first, second, third, cleared] = state.beats;
    expect(state.start).not.toHaveProperty("classification");
    expect(first.after.classification?.[0]).toMatchObject({ 3: "fixed", 17: "fixed" });
    expect(second.after.classification?.[0]).toMatchObject({ 0: "free", 3: "fixed", 17: "fixed" });
    expect(third.after.classification?.[0]).toMatchObject({ 0: "free", 3: "fixed", 17: "free" });
    expect(cleared.after).not.toHaveProperty("classification");
    expect(state.end).not.toHaveProperty("classification");
    const next = codeSceneState(sceneWith([{ say: "別の場面です。", type: [1] }]));
    expect(
      [next.start, next.beats[0].after, next.end].every((s) => !Object.hasOwn(s, "classification")),
    ).toBe(true);
  });

  it("一致は左から重ならない範囲を取り、すでに同じ色の指定は空振りにする", () => {
    const scene = sceneWith([
      { say: "一つ目を色分けします。", classify: { fixed: [{ line: 0, text: "aa" }] } },
      {
        say: "同じ色を指定します。",
        classify: { fixed: [{ line: 0, text: "aa" }] },
      },
    ]);
    scene.code = ["aaa"];
    expect(codeSceneState(scene).beats[0].after.classification).toEqual({
      0: { 0: "fixed", 1: "fixed" },
    });
    expect(validateCodeScene({ ...scene }, "scene", 2)).toEqual([
      expect.objectContaining({
        path: "scene.beats[1]",
        message: expect.stringContaining("空振り"),
      }),
    ]);
  });
});
