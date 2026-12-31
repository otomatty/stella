// 問16 応答を文字列にし、履歴から表示する応答を選ぶ
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 ApiResponse
//   ok が true → data（string）
//   ok が false → status（number）
//   条件: type と | で、ok で見分けられるユニオン型を書く
//
// 2. responseText
//   引数: response（ApiResponse）
//   戻り値: string
//     ok が true → data
//     ok が false → status を入れて "エラー 404" の形
//   例: responseText({ ok: false, status: 404 }) → "エラー 404"
//
// 3. readResponse
//   引数: log（readonly ApiResponse[]） ※ 応答の履歴
//   戻り値: string | null
//     成功がある → 最初の成功の表示（data が空文字でも選ぶ）
//     失敗だけある → 最後の失敗の表示
//     log が空 → null
//   条件: 選んだ応答の表示には responseText を使う
//   例:
//     log: [{ ok: false, status: 500 }, { ok: true, data: "" }, { ok: true, data: "後" }]
//     結果: ""
//
// 復習 問9、問10、問11、03章Q02問17、03章Q03問12

// ここから下に書く
