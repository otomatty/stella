// 問5 型 ArticleSummary を、Article から id と title を取り出して作る
//
// 入力: 定義済みの型 Article
// 出力: export する型 ArticleSummary。Article から id と title だけを取り出した型（{ id: number;
// title: string }）と同じになる
// 例:
//   const a: ArticleSummary = { id: 1, title: "はじめに" }  // 代入できる
//   const a: ArticleSummary = { id: 1 }  // 代入できない（title が足りない）
// 条件:
//   - プロパティを手で書き並べず、Pick を使って作る
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// ArticleSummary（Pick）。
//
// 復習　問1、問2、07章Q02問5

export type Article = {
  id: number;
  title: string;
  body: string;
  author: string;
  publishedAt: Date;
};

// ここに型 ArticleSummary を書く
