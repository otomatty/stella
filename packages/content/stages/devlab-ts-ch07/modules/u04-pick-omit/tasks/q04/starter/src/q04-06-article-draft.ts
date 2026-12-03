// 問6 型 ArticleDraft を、Article から id と publishedAt を除いて作る
//
// 入力: 定義済みの型 Article
// 出力: export する型 ArticleDraft。Article から id と publishedAt を除いた型（{ title: string; body: string; author: string }）と同じになる
// 例:
//   const a: ArticleDraft = { title: "はじめに", body: "本文", author: "taro" }  // 代入できる
//   const a: ArticleDraft = { id: 1, title: "はじめに", body: "本文", author: "taro" }  // 代入できない（id は除く）
// 条件:
//   - プロパティを手で書き並べず、Omit を使って作る

export type Article = {
  id: number;
  title: string;
  body: string;
  author: string;
  publishedAt: Date;
};

// ここに型 ArticleDraft を書く
