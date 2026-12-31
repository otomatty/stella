// 問12 回答を表示し、「はい」の数を数える
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Reply
//   真偽値、または "未回答"
//
// 2. answerText
//   引数: reply（Reply）
//   戻り値: string
//     reply が true → "はい"
//     reply が false → "いいえ"
//     reply が "未回答" → そのまま
//   条件: "未回答" と === で比べて場合を分ける
//   例: answerText(false) → "いいえ"
//
// 3. yesCount
//   引数: replies（readonly Reply[]）
//   戻り値: number
//     answerText の結果が "はい" になる回答の数。空の配列なら 0
//   例: yesCount([false, "未回答", true, true]) → 2
//   例: yesCount([]) → 0
//
// 復習 問5、問7、問10、01章Q07問10、02章Q04問7

// ここから下に書く
