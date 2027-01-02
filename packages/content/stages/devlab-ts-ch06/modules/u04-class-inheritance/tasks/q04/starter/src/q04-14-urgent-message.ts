// 問14 至急のメッセージを先に並べ、表示用の文字列にする
// クラスを2つ、関数を1つ書く。すべて export し、フィールド・引数・戻り値に型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Message
//   コンストラクタの引数: text（string）※ 本文。フィールド text に入れる
//
// メソッド format
//   引数: なし
//   戻り値: string
//     text
//   例: new Message("集合").format() → "集合"
//
// 2. クラス UrgentMessage extends Message
//   コンストラクタの引数: Message と同じ
//
// 上書きするメソッド format
//   引数: なし
//   戻り値: string
//     "【至急】" に親の結果をつないだ文字列
//   条件: 親の結果は super.format() で作る
//   例: new UrgentMessage("集合").format() → "【至急】集合"
//
// 3. inbox
//   引数: items（readonly Message[]）
//   戻り値: string[]
//     各メッセージの format() の結果。入力が空なら []
//   条件:
//     - UrgentMessage のインスタンスを先にし、ほかを後にする
//     - 本文に "【至急】" があっても、通常の Message は後にする
//     - グループ内は入力順のまま。items は変えない
//   例:
//     inbox([new Message("a"), new UrgentMessage("b"), new Message("c"), new UrgentMessage("d")])
//       → ["【至急】b", "【至急】d", "a", "c"]
//
// 復習 問7、問11、問13、06章Q01問10、06章Q03問11

// ここから下に書く
