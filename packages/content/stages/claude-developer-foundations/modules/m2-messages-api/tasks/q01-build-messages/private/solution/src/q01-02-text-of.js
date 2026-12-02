/**
 * 応答の content から、テキストのブロックの文字だけをつないで返す。
 * @param {{ content: { type: string, text?: string }[] }} response Messages API の応答
 * @returns {string}
 */
export function textOf(response) {
  return response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("");
}
