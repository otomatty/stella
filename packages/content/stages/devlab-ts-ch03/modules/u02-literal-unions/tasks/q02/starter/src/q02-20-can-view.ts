// 問20 閲覧できる投稿の題名を重複なく並べる
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Visibility
//   "public" か "private" のどちらか
//   条件: type と | でリテラル型のユニオンを定義する
//
// 2. canView
//   引数: visibility（Visibility）
//   引数: isOwner（boolean）※ 閲覧者が投稿者なら true
//   戻り値: boolean
//     visibility が "public" → true
//     visibility が "private" → isOwner
//   例: canView("private", false) → false
//
// 3. visibleTitles
//   引数: posts（readonly { title: string; visibility: Visibility; owner: number | string }[]）
//   引数: viewer（number | string）※ 閲覧者の ID
//   戻り値: string[]
//     閲覧できる題名を、最初に見えた順に並べた配列。1件もなければ []
//   条件:
//     - 投稿者と閲覧者の ID を文字列にして比較する。"07" と 7 は別
//     - canView で閲覧できる投稿を選ぶ
//     - 題名の前後の空白を除き、空の題名と2回目以降の同じ題名を省く
//     - 題名の大文字と小文字は区別する
//   例:
//     posts: [
//       { title: "月", visibility: "private", owner: 1 },
//       { title: "星", visibility: "public", owner: 2 },
//       { title: " 月 ", visibility: "private", owner: "7" },
//     ]
//     viewer: 7
//     結果: ["星", "月"]
//   （図は Web の問題ページにあります）
//
// 復習 問3、問13、問19、02章Q04問7、02章Q05問14、03章Q01問18

// ここから下に書く
