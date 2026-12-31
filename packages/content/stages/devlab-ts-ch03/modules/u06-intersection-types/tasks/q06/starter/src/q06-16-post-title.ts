// 問16 型 Post を Identified & Timestamped & { title: string } として定義して export し、postTitle を書く
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Post`
//
// **条件**
//
// - `type` を使い、`Identified & Timestamped & { title: string }` に `Post` という名前を付ける
//
// ## 2. `postTitle`
//
// `#` を付けた `id` と題名を、半角スペースでつないで返します。
//
// ```ts
// postTitle(post: Post): string
// ```
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// postTitle({ id: 1, createdAt: new Date("2026-12-01T09:00:00Z"), title: "はじめまして" })
// → "#1 はじめまして"
// ```
//
// ## 3. `latestTitle`
//
// `createdAt` が最も新しい投稿の表示文字列を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// latestTitle(posts: readonly Post[]): string | null
// ```
//
// | 投稿の配列 | 結果 |
// | --- | --- |
// | 最も新しい投稿が1件 | その投稿を選ぶ |
// | 最も新しい投稿が同時刻に複数 | その中で配列の先に出てくる投稿を選ぶ |
// | 空の配列 | `null` を返す |
//
// - 日時を比べるときは、`getTime()` が返す数値を使えます。
// - 元の配列は変えません。
//
// **条件**
//
// - 選んだ投稿の表示文字列は `postTitle` で作る
//
// **例**
//
// ```ts
// latestTitle([
//   { id: 1, title: "古", createdAt: new Date(0) },
//   { id: 2, title: "新", createdAt: new Date(10) },
//   { id: 3, title: "同", createdAt: new Date(10) },
// ])
// → "#2 新"
// ```
//
// 復習 問10、問13、問14、02章Q05問9、03章Q03問20

export type Timestamped = { createdAt: Date };

export type Identified = { id: number };

// ここに型 Post と関数 postTitle を書く
