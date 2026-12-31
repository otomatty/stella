// 問20 公開範囲と投稿者を見て閲覧できる題名を選ぶ
//
// 型を1つ、関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Visibility`
//
// 投稿の公開範囲を表す型です。値は公開の `"public"` と非公開の `"private"` のどちらかです。
//
// **条件**
//
// - `type` と `|` を使い、リテラル型のユニオンを定義する
//
// ## 2. `canView`
//
// 閲覧者が投稿を見られるかを返します。
//
// ```ts
// canView(visibility: Visibility, isOwner: boolean): boolean
// ```
//
// | 公開範囲 | 閲覧者 | 返す値 |
// | --- | --- | --- |
// | `"public"` | 誰でも | `true` |
// | `"private"` | 投稿者（`isOwner` が `true`） | `true` |
// | `"private"` | 投稿者以外 | `false` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// canView("private", false)
// → false
// ```
//
// ## 3. `visibleTitles`
//
// 閲覧者に見える投稿の題名を、重複のない一覧にして返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// visibleTitles(
//   posts: readonly {
//     title: string;
//     visibility: Visibility;
//     owner: number | string;
//   }[],
//   viewer: number | string,
// ): string[]
// ```
//
// 1. 投稿者と閲覧者のIDを文字列にして比べます。
// 2. `canView` で、閲覧者に見える投稿を選びます。
// 3. 選んだ投稿の題名から、前後の空白を取り除きます。
// 4. 空になった題名と、2回目以降に出てくる同じ題名を除きます。
//
// - 残った題名は最初に見えた順に返します。
// - 題名の大文字と小文字は区別します。
//
// **例**
//
// ```ts
// visibleTitles(
//   [
//     { title: "月", visibility: "private", owner: 1 },
//     { title: "星", visibility: "public", owner: 2 },
//     { title: " 月 ", visibility: "private", owner: "7" },
//   ],
//   7,
// )
// → ["星", "月"]
// ```
//
// 復習 問3、問13、問19、02章Q04問7、02章Q05問14、03章Q01問18

// ここに型 Visibility と関数 canView を書く
