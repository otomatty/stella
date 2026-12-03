import { describe, expect, test } from "vitest";
import { buildRequest } from "../src/q07-01-build-request.js";

const system = "注文サポートの窓口として回答してください。";
const returnHistory = {
  userId: "customer-08",
  conversationId: "return",
  messages: [
    { role: "user", content: "注文 A-101 を返品したいです。" },
    {
      role: "assistant",
      content: [{ type: "text", text: "商品の状態を教えてください。" }],
    },
  ],
};
const addressHistory = {
  userId: "customer-08",
  conversationId: "address",
  messages: [
    { role: "user", content: "注文 B-202 の配送先を変えたいです。" },
    { role: "assistant", content: "新しい配送先を教えてください。" },
  ],
};
const input = {
  userId: "customer-08",
  conversationId: "return",
  text: "開封済みでも返せますか？",
};

describe("buildRequest", () => {
  test("単独の会話で以前の発言の順と本文を保つ", () => {
    const store = { system, histories: [structuredClone(returnHistory)] };
    const request = buildRequest(store, input);

    expect(request.messages.slice(0, 2)).toEqual(returnHistory.messages);
    expect(store.histories).toEqual([returnHistory]);
  });

  test("同じ利用者の別のタブを除き、選んだ会話の発言を送る", () => {
    const store = { system, histories: [addressHistory, returnHistory] };
    const request = buildRequest(store, input);

    expect(request.messages).toEqual([
      ...returnHistory.messages,
      { role: "user", content: input.text },
    ]);
  });

  test("会話 ID が同じでも別の利用者の発言は送らない", () => {
    const otherCustomer = {
      userId: "customer-09",
      conversationId: "return",
      messages: [{ role: "user", content: "別の注文を返品したいです。" }],
    };
    const store = { system, histories: [otherCustomer, returnHistory] };
    const request = buildRequest(store, input);

    expect(request.messages).toEqual([
      ...returnHistory.messages,
      { role: "user", content: input.text },
    ]);
  });

  test("新しいタブでは同じ利用者の既存の会話を引き継がない", () => {
    const store = { system, histories: [returnHistory] };
    const request = buildRequest(store, {
      ...input,
      conversationId: "new-order",
      text: "注文方法を教えてください。",
    });

    expect(request.messages).toEqual([
      { role: "user", content: "注文方法を教えてください。" },
    ]);
  });

  test("system を保ち、履歴が空でも入力を user の発言で渡す", () => {
    const request = buildRequest({ system, histories: [] }, input);

    expect(request).toEqual({
      system,
      messages: [{ role: "user", content: input.text }],
    });
  });
});
