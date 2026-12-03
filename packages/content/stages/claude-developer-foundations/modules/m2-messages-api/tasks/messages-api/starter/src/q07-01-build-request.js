// 問8 別のタブの発言が混ざるのを直す
//
// 注文サポートでは、同じ利用者が返品と配送先の変更を別々のタブで相談できます。
// `buildRequest(store, { userId, conversationId, text })` は、保存済みの履歴を読み、
// Messages API に渡す本文のうち `system` と `messages` を作ります。
// 報告と送信ログを読み、関数を直してください。
//
// **障害の報告**
//
// > 返品のタブで「開封済みでも返せますか？」と聞いたのに、配送先の変更方法が返ってきました。
//
// **証拠**
//
// 返品のタブで送信したときのログです。
//
// ```text
// userId = "customer-08"
// conversationId = "return"
// text = "開封済みでも返せますか？"
// store.system = "注文サポートの窓口として回答してください。"
// system = "注文サポートの窓口として回答してください。\n開封済みでも返せますか？"
// messages = [
//   { role: "user", content: "注文 A-101 を返品したいです。" },
//   { role: "assistant", content: "商品の状態を教えてください。" },
//   { role: "user", content: "注文 B-202 の配送先を変えたいです。" },
//   { role: "assistant", content: "新しい配送先を教えてください。" }
// ]
// ```
//
// **直したあとの動き**
//
// - `store.histories` から、`userId` と `conversationId` の両方が一致する履歴を使います。
// - 保存済みの発言は、順番も中身もそのまま送ります。履歴がなければ空の履歴から始めます。
// - 新しい発言を `role: "user"`、`content: text` のメッセージとして末尾に足します。
// - `system` には運用者の指示 `store.system` をそのまま使います。
// - 戻り値は `{ system, messages }` のままです。保存済みの履歴は変更しません。
//
// 同じ会話 ID でも利用者が違えば別の履歴です。以前の発言がブロックの配列なら、配列のまま送ります。

/**
 * 保存済みの会話からリクエスト本文を作る。
 * @param {{ system: string, histories: { userId: string, conversationId: string, messages: object[] }[] }} store
 * @param {{ userId: string, conversationId: string, text: string }} input
 * @returns {{ system: string, messages: object[] }}
 */
export function buildRequest(store, { userId, conversationId, text }) {
  const messages = store.histories
    .filter((history) => history.userId === userId)
    .flatMap((history) => history.messages);
  return { system: `${store.system}\n${text}`, messages };
}
