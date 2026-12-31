// 問15 画像の寸法と動画の長さを表示し、指定の大きさ以上のものを選ぶ
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Media
//   type が "image" → width（number）、height（number）
//   type が "video" → seconds（number）
//   条件: type と | で、type プロパティで見分けられるユニオン型を書く
//
// 2. mediaInfo
//   引数: media（Media）
//   戻り値: string
//     type が "image" → 幅、高さの順で "画像 100×200" の形
//     type が "video" → 秒数を入れて "動画 90秒" の形
//   例: mediaInfo({ type: "video", seconds: 90 }) → "動画 90秒"
//
// 3. largeMedia
//   引数: list（readonly Media[]）
//   引数: minimumArea（number） ※ 画像の面積の下限
//   引数: minimumSeconds（number） ※ 動画の秒数の下限
//   戻り値: string[]
//     条件に合う画像と動画を mediaInfo で表示し、入力順に並べた配列
//     該当がなければ []
//   条件:
//     - 画像は幅 × 高さが minimumArea 以上なら選ぶ
//     - 動画は秒数が minimumSeconds 以上なら選ぶ
//   例:
//     list: [
//       { type: "image", width: 3, height: 4 },
//       { type: "video", seconds: 8 },
//       { type: "video", seconds: 10 },
//     ]
//     minimumArea: 12
//     minimumSeconds: 10
//     結果: ["画像 3×4", "動画 10秒"]
//
// 復習 問1、問10、問13、02章Q04問7、03章Q02問17

// ここから下に書く
