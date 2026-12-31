// 問17 型 Draftと、型 Publishedを定義して export し、publish を書く
//
// 型と関数を2つずつ作り、すべて同じファイルから export します。
//
// ## 1. `Draft`
//
// 原稿の型です。題名を表す `title` の型は `string` です。
//
// ## 2. `Published`
//
// 公開した投稿の型です。`Draft` に公開日時 `publishedAt` を足します。
//
// **条件**
//
// - `type` を使い、`Draft & { publishedAt: Date }` に `Published` という名前を付ける
//
// ## 3. `publish`
//
// 原稿に公開日時 `at` を `publishedAt` として足し、`Published` を返します。
//
// ```ts
// publish(draft: Draft, at: Date): Published
// ```
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// publish({ title: "お知らせ" }, new Date("2026-12-01T09:00:00Z"))
// → { title: "お知らせ", publishedAt: new Date("2026-12-01T09:00:00Z") }
// ```
//
// ## 4. `publishReady`
//
// 公開できる原稿を、公開した投稿の配列にして返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// publishReady(drafts: readonly (Draft | null)[], at: Date): Published[]
// ```
//
// | 原稿 | 扱い |
// | --- | --- |
// | 原稿がない（`null`） | 除く |
// | 題名から前後の空白を除くと空になる | 除く |
// | それ以外 | 題名の前後の空白を除いたコピーを公開する |
//
// - 残った原稿は入力順に並べます。
//
// **条件**
//
// - コピーと公開日時 `at` を `publish` に渡す
//
// **例**
//
// ```ts
// publishReady([null, { title: " 月 " }, { title: " " }, { title: "海" }], new Date(5))
// → [
//   { title: "月", publishedAt: new Date(5) },
//   { title: "海", publishedAt: new Date(5) },
// ]
// ```
//
// 復習 問3、問4、問16、03章Q03問12、03章Q04問16

// ここに型 Draft、型 Published と関数 publish を書く
