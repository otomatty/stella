// 問2 タグの中身を取り出す
//
// 前置きなどが付いた応答から、指定されたタグの中にある答えを取り出してください。
//
// `readTag(text, tag)`
//
// 応答の文章から、`<tag>` と `</tag>` に挟まれた中身を取り出します。
//
// - 中身は、前後の空白と改行を除いて返します。
// - 同じタグが複数あれば、最初の中身を返します。
// - 開くタグか閉じるタグが見つからなければ `null` を返します。
//
// ```js
// readTag("確認しました。\n<answer>\n翌月 5 日までです。\n</answer>", "answer"); // => "翌月 5 日までです。"
// readTag("翌月 5 日までです。", "answer"); // => null
// ```

/**
 * 応答の文章から、指定したタグの中身を取り出す。
 * @param {string} text 応答の文章
 * @param {string} tag タグの名前 (例: "answer")
 * @returns {string | null}
 */
export function readTag(text, tag) {
  return text.split(`<${tag}>`)[1];
}
