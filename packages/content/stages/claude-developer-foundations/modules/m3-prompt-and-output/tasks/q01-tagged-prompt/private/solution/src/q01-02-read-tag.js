/**
 * 応答の文章から、指定したタグの中身を取り出す。
 * @param {string} text 応答の文章
 * @param {string} tag タグの名前 (例: "answer")
 * @returns {string | null}
 */
export function readTag(text, tag) {
  const open = `<${tag}>`;
  const start = text.indexOf(open);
  if (start === -1) return null;
  const end = text.indexOf(`</${tag}>`, start + open.length);
  if (end === -1) return null;
  return text.slice(start + open.length, end).trim();
}
