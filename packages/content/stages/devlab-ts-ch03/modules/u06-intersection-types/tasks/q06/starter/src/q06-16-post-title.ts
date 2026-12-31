// 問16 投稿の番号と題名を表示し、いちばん新しい投稿を選ぶ
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
// Identified 型と Timestamped 型は定義済み。
//
// 1. 型 Post
//   識別番号、作成日時、題名を持つ投稿
//   条件: type で Identified & Timestamped & { title: string } に名前を付ける
//
// 2. postTitle
//   引数: post（Post）
//   戻り値: string
//     "#1 はじめまして" の形。番号と題名の間は半角スペース1つ
//   例: postTitle({ id: 1, createdAt: new Date(0), title: "はじめまして" }) → "#1 はじめまして"
//
// 3. latestTitle
//   引数: posts（readonly Post[]）
//   戻り値: string | null
//     posts が空 → null
//     それ以外 → createdAt が最も新しい投稿の postTitle の結果
//   条件:
//     - 最も新しい投稿が同時刻に複数あれば、その中で先頭の投稿を選ぶ
//     - 配列は変更しない
//   補足: getTime() で日時を数値として比べられる。負の値もある
//   例:
//     posts: [
//       { id: 1, title: "古", createdAt: new Date(-2) },
//       { id: 2, title: "新", createdAt: new Date(-1) },
//       { id: 3, title: "同", createdAt: new Date(-1) },
//     ]
//     結果: "#2 新"
//   （図は Web の問題ページにあります）
//
// 復習 問10、問13、問14、02章Q05問9、03章Q03問20

export type Timestamped = { createdAt: Date };

export type Identified = { id: number };

// ここから下に書く
