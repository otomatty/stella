/**
 * 保存済みの会話からリクエスト本文を作る。
 * @param {{ system: string, histories: { userId: string, conversationId: string, messages: object[] }[] }} store
 * @param {{ userId: string, conversationId: string, text: string }} input
 * @returns {{ system: string, messages: object[] }}
 */
export function buildRequest(store, { userId, conversationId, text }) {
  const messages = store.histories
    .filter(
      (history) =>
        history.userId === userId && history.conversationId === conversationId,
    )
    .flatMap((history) => history.messages);
  messages.push({ role: "user", content: text });
  return { system: store.system, messages };
}
