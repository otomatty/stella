// 問15 型 Mediaを定義して export し、mediaInfo を書く
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Media`
//
// 画像と動画を表す型を定義します。
//
// | 種類 | `type` | ほかのプロパティ |
// | --- | --- | --- |
// | 画像 | `"image"` | 幅 `width: number` と高さ `height: number` |
// | 動画 | `"video"` | 秒数 `seconds: number` |
//
// **条件**
//
// - `type` と `|` を使い、判別可能なユニオン型を定義する
//
// ## 2. `mediaInfo`
//
// 画像の寸法や動画の長さを、表示用の文字列にして返します。
//
// ```ts
// mediaInfo(media: Media): string
// ```
//
// | `type` | 返す値 |
// | --- | --- |
// | `"image"` | `"画像 100×200"` の形。`×` の左に `width`、右に `height` を入れる |
// | `"video"` | `"動画 90秒"` の形。`秒` の前に `seconds` を入れる |
//
// - 種類と寸法や長さの間には、半角スペースを1つ入れます。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// mediaInfo({ type: "image", width: 100, height: 200 })
// → "画像 100×200"
// ```
//
// ```ts
// mediaInfo({ type: "video", seconds: 90 })
// → "動画 90秒"
// ```
//
// ## 3. `largeMedia`
//
// 指定の大きさや長さを満たす画像と動画の表示を、配列で返します。
//
// ```ts
// largeMedia(
//   list: readonly Media[],
//   minimumArea: number,
//   minimumSeconds: number,
// ): string[]
// ```
//
// | 種類 | 選ぶもの |
// | --- | --- |
// | 画像 | 面積が `minimumArea` 以上 |
// | 動画 | 秒数が `minimumSeconds` 以上 |
//
// - 選んだものを `mediaInfo` で表示します。
// - 表示は入力順に並べます。
//
// **例**
//
// ```ts
// largeMedia([
//   { type: "image", width: 3, height: 4 },
//   { type: "video", seconds: 8 },
//   { type: "image", width: 3, height: 3 },
//   { type: "video", seconds: 10 },
// ], 12, 10)
// → ["画像 3×4", "動画 10秒"]
// ```
//
// 復習 問1、問10、問13、02章Q04問7、03章Q02問17

// ここに型 Media と関数 mediaInfo を書く
