import { describe, expect, test } from "vitest";
import { decideNext } from "../src/q04-01-decide-next.js";

const limits = { maxTurns: 8, maxConsecutiveFailures: 3 };
const orderInput = { id: "A-17", detail: "delivery" };

function toolCall(id, input = orderInput, name = "get_order") {
  return { type: "tool_use", id, name, input };
}

function round(id, { input, name, isError = true } = {}) {
  return {
    call: toolCall(id, input, name),
    result: {
      type: "tool_result",
      tool_use_id: id,
      content: isError ? "保守中" : "発送済み",
      is_error: isError,
    },
  };
}

function toolResponse(id) {
  return {
    stop_reason: "tool_use",
    content: [{ type: "text", text: "注文を確認します。" }, toolCall(id)],
  };
}

describe("decideNext", () => {
  test("呼び出し ID や入力のキー順が変わっても、同じ失敗が上限に達したら止める", () => {
    const history = [
      round("toolu_1"),
      round("toolu_2", { input: { detail: "delivery", id: "A-17" } }),
      round("toolu_3"),
    ];
    expect(decideNext(history, toolResponse("toolu_4"), limits)).toEqual({
      status: "incomplete",
      reason: "repeated-tool-error",
    });
  });

  test("失敗がなくても、今回の応答でターン数の上限に達したら止める", () => {
    const history = [round("toolu_1", { isError: false })];
    expect(
      decideNext(history, toolResponse("toolu_2"), { ...limits, maxTurns: 2 }),
    ).toEqual({
      status: "incomplete",
      reason: "turn-limit",
    });
  });

  test("一時的な失敗が続いても、上限に達するまでは照会を続ける", () => {
    const history = [round("toolu_1"), round("toolu_2")];
    expect(decideNext(history, toolResponse("toolu_3"), limits)).toEqual({
      status: "continue",
      reason: null,
    });
  });

  test("間に成功が入ると、それより前の失敗は連続に数えない", () => {
    const history = [
      round("toolu_1"),
      round("toolu_2"),
      round("toolu_3", { isError: false }),
      round("toolu_4"),
    ];
    expect(decideNext(history, toolResponse("toolu_5"), limits)).toEqual({
      status: "continue",
      reason: null,
    });
  });

  test("違うツール名や入力での失敗は、同じ失敗の連続を切る", () => {
    const cases = [
      round("toolu_3", { name: "get_delivery" }),
      round("toolu_3", { input: { id: "A-18", detail: "delivery" } }),
    ];
    for (const differentCall of cases) {
      const history = [
        round("toolu_1"),
        round("toolu_2"),
        differentCall,
        round("toolu_4"),
      ];
      expect(decideNext(history, toolResponse("toolu_5"), limits)).toEqual({
        status: "continue",
        reason: null,
      });
    }
  });

  test("最後に使えるターンで end_turn が届いたら完了する", () => {
    const history = [round("toolu_1", { isError: false })];
    const response = {
      stop_reason: "end_turn",
      content: [{ type: "text", text: "発送済みです。" }],
    };
    expect(decideNext(history, response, { ...limits, maxTurns: 2 })).toEqual({
      status: "completed",
      reason: null,
    });
  });
});
