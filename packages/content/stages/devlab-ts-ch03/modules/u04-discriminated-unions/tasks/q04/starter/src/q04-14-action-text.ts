// 問14 イベントを型で見分け、最後のクリックを表示する
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `UserAction`
//
// クリックとキー入力を表す型を定義します。
//
// | 操作 | `kind` | ほかのプロパティ |
// | --- | --- | --- |
// | クリック | `"click"` | 位置 `x: number` と `y: number` |
// | キー入力 | `"key"` | キーの名前 `key: string` |
//
// **条件**
//
// - `type` と `|` を使い、判別可能なユニオン型を定義する
//
// ## 2. `actionText`
//
// 操作を表示する文字列を返します。
//
// ```ts
// actionText(event: UserAction): string
// ```
//
// | `kind` | 返す値 |
// | --- | --- |
// | `"click"` | `"click(10, 20)"` の形。かっこ内は `x`、`y` の順 |
// | `"key"` | `"key(Enter)"` の形。かっこ内は `key` |
//
// - クリックの表示では、カンマの後ろに半角スペースを1つ入れます。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// actionText({ kind: "click", x: 10, y: 20 })
// → "click(10, 20)"
// ```
//
// ```ts
// actionText({ kind: "key", key: "Enter" })
// → "key(Enter)"
// ```
//
// ## 3. `lastClick`
//
// 最後のクリックを表示する文字列を返します。
//
// ```ts
// lastClick(events: readonly UserAction[]): string | undefined
// ```
//
// | クリック | 返す値 |
// | --- | --- |
// | ある | 最後に現れたクリックを `actionText` で表示した文字列 |
// | ない | `undefined` |
//
// - キー入力は飛ばします。
//
// **例**
//
// ```ts
// lastClick([
//   { kind: "click", x: 1, y: 2 },
//   { kind: "click", x: 0, y: -3 },
//   { kind: "key", key: "a" },
// ])
// → "click(0, -3)"
// ```
//
// 復習 問1、問9、問12、02章Q06問9、03章Q03問9

// ここに型 UserAction と関数 actionText を書く
