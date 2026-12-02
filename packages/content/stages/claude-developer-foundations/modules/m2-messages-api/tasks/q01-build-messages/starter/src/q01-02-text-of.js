// 問2 応答のブロックから本文を読む
//
// 社内ヘルプデスクの画面に表示するため、Messages API の応答から本文を取り出してください。
//
// `textOf(response)`
//
// 応答の `content` から、`type` が `"text"` のブロックの `text` を順につないだ文字列を返します。テキスト以外のブロックは飛ばし、`content` が空なら `""` を返します。
//
// ```js
// textOf({ content: [{ type: "text", text: "注文 A-1024 は" }, { type: "text", text: "明日届きます。" }] });
// // => "注文 A-1024 は明日届きます。"
// ```

/**
 * 応答の content から、テキストのブロックの文字だけをつないで返す。
 * @param {{ content: { type: string, text?: string }[] }} response Messages API の応答
 * @returns {string}
 */
export function textOf(response) {
  return response.content[0]?.text ?? "";
}
