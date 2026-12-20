// 問6 型 ArticleDraft を、Article から id と publishedAt を除いて作る
//
// 入力: 定義済みの型 Article
// 出力: export する型 ArticleDraft。Article から id と publishedAt を除いた型（{ title: string;
// body: string; author: string }）と同じになる
// 例:
//   const a: ArticleDraft = { title: "はじめに", body: "本文", author: "taro" }  // 代入できる
//   const a: ArticleDraft = { id: 1, title: "はじめに", body: "本文",
// author: "taro" }  // 代入できない（id は除く）
// 条件:
//   - プロパティを手で書き並べず、Omit を使って作る
// 型 DraftFields も export してください。省いた後の ArticleDraft のキーを keyof で取り出します。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// ArticleDraft（Omit）。
//
// 復習 問4、問5、07章Q02問1、07章Q03問1

export type Article = {
  id: number;
  title: string;
  body: string;
  author: string;
  publishedAt: Date;
};

// ここに型 ArticleDraft を書く
