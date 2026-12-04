import { describe, expect, test } from "vitest";
import { buildNextInput } from "../src/q05-01-build-next-input.js";

const notes = {
  scope: "2026 年 11 月の注文だけ",
  progress: "1〜2 ページ確認済み。次は 3 ページ",
  tokens: 25,
};
const firstMessage = {
  kind: "message",
  text: "11 月の注文だけ調べてください。",
  tokens: 40,
};
const recentMessage = {
  kind: "message",
  text: "次のページも同じ条件で確認します。",
  tokens: 55,
};
const toolResult = {
  kind: "tool-result",
  rows: [
    {
      orderId: "A-17",
      orderedOn: "2026-12-01",
      status: "遅配",
      warehouse: "東",
      packingNotes: "梱包手順の記録",
    },
    {
      orderId: "A-18",
      orderedOn: "2026-11-30",
      status: "発送済み",
      warehouse: "西",
      packingNotes: "梱包時に確認済み",
    },
  ],
  tokens: 450,
  selectedTokens: 60,
};
const selectedResult = {
  ...toolResult,
  rows: [
    { orderId: "A-17", orderedOn: "2026-12-01", status: "遅配" },
    { orderId: "A-18", orderedOn: "2026-11-30", status: "発送済み" },
  ],
  tokens: 60,
};

describe("buildNextInput", () => {
  test("上限に余裕があっても、全行を必要な 3 列に絞った写しを入れる", () => {
    const history = [toolResult];
    const original = structuredClone(history);
    const input = buildNextInput(history, notes, 512);
    expect(input).toEqual({
      notes,
      history: [selectedResult],
      estimatedTokens: 85,
    });
    expect(history).toEqual(original);
  });

  test("列を絞って上限ちょうどに収まるなら、最初の発言も残す", () => {
    const history = [firstMessage, toolResult, recentMessage];
    expect(buildNextInput(history, notes, 180)).toEqual({
      notes,
      history: [firstMessage, selectedResult, recentMessage],
      estimatedTokens: 180,
    });
  });

  test("絞っても上限を超えるときは、古い発言だけを外してメモと直近の発言を残す", () => {
    const history = [toolResult, firstMessage, recentMessage];
    expect(buildNextInput(history, notes, 140)).toEqual({
      notes,
      history: [selectedResult, recentMessage],
      estimatedTokens: 140,
    });
  });

  test("先頭だけを外しても収まらないときは、さらに古い順に発言を外す", () => {
    const followUp = { kind: "message", text: "確認を続けます。", tokens: 20 };
    const history = [firstMessage, toolResult, recentMessage, followUp];
    expect(buildNextInput(history, notes, 105)).toEqual({
      notes,
      history: [selectedResult, followUp],
      estimatedTokens: 105,
    });
  });

  test("メモと絞った結果だけで上限を超えるときは、その合計を返す", () => {
    const input = buildNextInput([firstMessage, toolResult], notes, 80);
    expect(input).toEqual({
      notes,
      history: [selectedResult],
      estimatedTokens: 85,
    });
  });

  test("ツール結果がなく上限内なら、メモと発言をそのまま引き継ぐ", () => {
    expect(buildNextInput([firstMessage], notes, 65)).toEqual({
      notes,
      history: [firstMessage],
      estimatedTokens: 65,
    });
  });
});
