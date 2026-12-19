// 問11 型 Tag を、TAGS の要素の型として作る（as const がないので string になる）
// 定義済みの定数は書き換えません。
// 配列の要素の型は、型を手で書き写さず (typeof 配列)[number] で取り出します。

export const TAGS = ["new", "sale"];

export type Tag = (typeof TAGS)[number];

export function allTags(...added: Tag[]): Tag[] {
  const tags = [...TAGS];
  for (const value of added) {
    const tag = value.trim();
    if (tag !== "" && !tags.includes(tag)) {
      tags.push(tag);
    }
  }
  return tags;
}
