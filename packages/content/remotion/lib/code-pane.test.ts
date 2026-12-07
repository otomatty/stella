import { describe, expect, it } from "vitest";
import {
  CODE_PANE,
  codeCells,
  codeLineHeight,
  codePaneWidth,
  fadeAt,
  lineGlow,
  lineLevel,
  swapOpacity,
  tokenize,
  underlineOpacity,
} from "./code-pane";

describe("code-pane", () => {
  it("強調の指定が無ければ全行が明るい", () => {
    expect(lineLevel(2, undefined, 5)).toBe(1);
  });
  it("強調する行は明るいまま、ほかの行は 0.3 秒で暗くなる", () => {
    const lit = [{ at: 1, lines: [3] }];
    expect(lineLevel(0, lit, 0.5)).toBe(1);
    expect(lineLevel(0, lit, 1.15)).toBeCloseTo((1 + CODE_PANE.dim) / 2);
    expect(lineLevel(0, lit, 2)).toBeCloseTo(CODE_PANE.dim);
    expect(lineLevel(3, lit, 2)).toBe(1);
  });
  it("次の強調へは現在の明るさから補間する", () => {
    const lit = [
      { at: 1, lines: [3] },
      { at: 3, lines: [0] },
    ];
    expect(lineLevel(3, lit, 2)).toBe(1);
    expect(lineLevel(3, lit, 4)).toBeCloseTo(CODE_PANE.dim);
    expect(lineLevel(0, lit, 4)).toBe(1);
  });
  it("背景とアクセント線は指定した時刻までどの行にも出ない", () => {
    const lit = [{ at: 1, lines: [1] }];
    expect([0, 1].map((line) => lineGlow(line, lit, 0.5))).toEqual([0, 0]);
    expect([0, 1].map((line) => lineGlow(line, lit, 1))).toEqual([0, 0]);
    expect(lineGlow(1, lit, 1.15)).toBeCloseTo(0.5);
    expect([0, 1].map((line) => lineGlow(line, lit, 2))).toEqual([0, 1]);
  });
  it("次の強調では背景とアクセント線が指定行へ切り替わる", () => {
    const lit = [
      { at: 1, lines: [1] },
      { at: 3, lines: [0] },
    ];
    expect([0, 1].map((line) => lineGlow(line, lit, 2))).toEqual([0, 1]);
    expect(lineGlow(0, lit, 3.15)).toBeCloseTo(0.5);
    expect(lineGlow(1, lit, 3.15)).toBeCloseTo(0.5);
    expect([0, 1].map((line) => lineGlow(line, lit, 4))).toEqual([1, 0]);
  });
  it("強調の指定が無ければ背景とアクセント線は出ない", () => {
    expect(lineGlow(0, undefined, 5)).toBe(0);
    expect(lineGlow(0, [], 5)).toBe(0);
  });
  it("行の入れ替えは古い行が消え、新しい行が出る", () => {
    expect(swapOpacity({ at: 2 }, 1)).toEqual({ previous: 1, next: 0 });
    expect(swapOpacity({ at: 2 }, 3)).toEqual({ previous: 0, next: 1 });
    expect(swapOpacity(undefined, 3)).toEqual({ previous: 1, next: 0 });
  });
  it("下線は from で出て、to で消える", () => {
    const u = { from: 1, to: 3 };
    expect(underlineOpacity(u, 0)).toBe(0);
    expect(underlineOpacity(u, 2)).toBe(1);
    expect(underlineOpacity(u, 4)).toBe(0);
    expect(fadeAt(1.5, 1, 1)).toBe(0.5);
  });
  it("寸法は code の場面と同じ式", () => {
    expect(codeLineHeight(30)).toBe(45);
    expect(codePaneWidth(51, 30)).toBe(Math.ceil(51 * 0.6 * 30) + 48);
  });
  it("構文の色は code の場面の色と同じ", () => {
    const tokens = tokenize("const seats = [5];");
    expect(tokens.find((t) => t.text === "const")?.color).toBe("#c4a5ff");
    expect(tokens.find((t) => t.text === "5")?.color).toBe("#ffcd91");
    expect(tokens.map((t) => t.text).join("")).toBe("const seats = [5];");
  });

  it("codeCells は半角を 1、全角を 1 / 0.6 と数える", () => {
    const w = CODE_PANE.wide / CODE_PANE.advance;
    expect(codeCells("sheet.push(")).toBe(11);
    expect(codeCells("控え")).toBeCloseTo(2 * w);
    expect(codeCells("a控、Ｂb")).toBeCloseTo(2 + 3 * w);
    expect(codeCells("")).toBe(0);
  });

  it("全角を含む行では、全角のあとの断片の offset が全角の幅で進む", () => {
    const w = CODE_PANE.wide / CODE_PANE.advance;
    const tokens = tokenize('sheet.push("控え");');
    const last = tokens[tokens.length - 1];
    expect(last.text).toBe(");");
    expect(last.offset).toBeCloseTo(12 + 2 * w + 1);
    const quote = tokens.find((t) => t.text.includes("控え"));
    expect(quote?.offset).toBeCloseTo(11);
  });
});
