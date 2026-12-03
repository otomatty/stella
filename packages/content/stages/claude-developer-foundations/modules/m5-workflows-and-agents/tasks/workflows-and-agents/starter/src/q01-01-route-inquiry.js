// 問1 入力で振り分ける
//
// 問い合わせの窓口に、ルーティングのワークフローを作ります。最初の呼び出しで問い合わせを分類し、種類ごとに決めたモデル・指示で答えさせます。2 つの関数を直してください。いまの実装は、分類を使わず、どの問い合わせも同じ行き先で答えています。
//
// 作るもの
//
// `parseCategory(label, categories)`
//
// 分類の呼び出しが返した文字列 `label` を、決めた種類の名前(`categories`、小文字)にそろえます。
//
// - 前後の空白と改行を除き、小文字にし、末尾の句読点(`.`・`。`・`、`・`,`・`!`・`?` とその全角)を外します。
// - そろえた文字列が `categories` のどれかと完全に一致すれば、その名前を返します。一致しなければ `null` を返します。
//
// ```js
// parseCategory("  Technical\n", ["billing", "technical", "general"]); // => "technical"
// parseCategory("refund", ["billing", "technical", "general"]); // => null
// ```
//
// `routeInquiry(text, options)`
//
// | 値 | 中身 |
// | --- | --- |
// | `classify` | 問い合わせの本文を受け取り、分類の文字列を返す関数(`async`)。本物では Claude の呼び出し |
// | `send` | リクエストを送り、応答(`{ content }`)を返す関数(`async`) |
// | `routes` | 種類の名前ごとの `{ model, system, maxTokens }` |
// | `fallback` | 分類がどの種類にも当てはまらないときの行き先(`routes` の名前) |
//
// - `fallback` が `routes` になければ、何も送らずに、その名前を含むメッセージの `Error` を投げます。
// - `classify(text)` の結果を `parseCategory` で `routes` の名前にそろえます。`null` なら `fallback` の行き先にします。
// - 行き先の `model`・`maxTokens`・`system` と、問い合わせを `user` の発言にした `messages` で、`send` を 1 回呼びます(`max_tokens` と `system` の項目名に注意)。
// - `{ category: 行き先の名前, model, text: 応答のテキストのブロックをつないだ文字列, fellBack: fallback に回したか }` を返します。

/**
 * 分類の結果を、決めた種類の名前にそろえる。どれにも当てはまらなければ null。
 * @param {string} label 分類の呼び出しが返した文字列
 * @param {string[]} categories 決めた種類の名前 (小文字)
 * @returns {string | null}
 */
export function parseCategory(label, categories) {
  return categories.includes(label) ? label : null;
}

/**
 * 問い合わせを分類し、種類ごとの指示とモデルで答えさせる。
 * @param {string} text 問い合わせの本文
 * @param {{
 *   classify: (text: string) => Promise<string>,
 *   send: (request: object) => Promise<{ content: { type: string, text?: string }[] }>,
 *   routes: Record<string, { model: string, system: string, maxTokens: number }>,
 *   fallback: string,
 * }} options
 * @returns {Promise<{ category: string, model: string, text: string, fellBack: boolean }>}
 */
export async function routeInquiry(text, options) {
  const route = options.routes[options.fallback];
  const message = await options.send({
    model: route.model,
    max_tokens: route.maxTokens,
    messages: [{ role: "user", content: text }],
  });
  return {
    category: options.fallback,
    model: route.model,
    text: message.content[0].text,
    fellBack: false,
  };
}
