// 問17 題名のある原稿に公開日時を付ける
// 型を2つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Draft
//   title（string）を持つ原稿
//
// 2. 型 Published
//   原稿に公開日時を加えたもの
//   条件: type で Draft & { publishedAt: Date } に名前を付ける
//
// 3. publish
//   引数: draft（Draft）
//   引数: at（Date）※ 公開日時
//   戻り値: Published
//     title → draft の題名
//     publishedAt → 渡された公開日時
//   例: publish({ title: "お知らせ" }, new Date(0)) → { title: "お知らせ", publishedAt: new Date(0) }
//
// 4. publishReady
//   引数: drafts（readonly (Draft | null)[]）
//   引数: at（Date）※ 共通の公開日時
//   戻り値: Published[]
//     公開できる原稿を入力順に並べた配列。1件もなければ []
//   条件:
//     - null と、前後の空白を除くと題名が空になる原稿を除く
//     - 題名を整えたコピーと at を publish に渡す
//     - 元の配列や原稿は変更しない
//   例:
//     drafts: [null, { title: " 月 " }, { title: " " }, { title: "海" }]
//     at: new Date(5)
//     結果: [{ title: "月", publishedAt: new Date(5) }, { title: "海", publishedAt: new Date(5) }]
//   （図は Web の問題ページにあります）
//
// 復習 問3、問4、問16、03章Q03問12、03章Q04問16

// ここから下に書く
