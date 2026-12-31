// 問18 型 Tagged を Named & { tags: string[] } として定義して export し、addTag を書く
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Tagged`
//
// **条件**
//
// - `type` を使い、`Named & { tags: string[] }` に `Tagged` という名前を付ける
//
// ## 2. `addTag`
//
// `tags` の末尾に `tag` を足した、新しい `Tagged` を返します。
//
// ```ts
// addTag(x: Tagged, tag: string): Tagged
// ```
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// addTag({ name: "メモ", tags: ["a"] }, "b")
// → { name: "メモ", tags: ["a", "b"] }
// ```
//
// ## 3. `tagAll`
//
// 新しいタグだけを追加した `Tagged` を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// tagAll(x: Tagged, extras: readonly string[]): Tagged
// ```
//
// | 前後の空白を除いたタグ | 扱い |
// | --- | --- |
// | 空の文字列 | 追加しない |
// | 元の `tags` にある | 追加しない |
// | 今回すでに追加した | 追加しない |
// | それ以外 | 末尾に追加する |
//
// - 元の `tags` には重複がないものとします。
// - 追加するタグは、`extras` に並んでいる順に扱います。
// - 何も追加しない場合も、オブジェクトと `tags` の配列は新しく作ります。
//
// **条件**
//
// - タグの追加には `addTag` を使う
//
// **例**
//
// ```ts
// tagAll({ name: "A", tags: ["文"] }, [" 文 ", "理", "理", " "])
// → { name: "A", tags: ["文", "理"] }
// ```
//
// 復習 問3、問11、問17、02章Q05問14、03章Q01問18

export type Named = { name: string };

// ここに型 Tagged と関数 addTag を書く
