// 問15 指定秒数以下のタイマーを短い順に表示する
// クラスを2つ、関数を1つ書く。すべて export し、フィールド・引数・戻り値に型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Timer
//   コンストラクタの引数: seconds（number）※ readonly のフィールド seconds に入れる
//
// メソッド label
//   引数: なし
//   戻り値: string
//     "60秒" の形
//   例: new Timer(60).label() → "60秒"
//
// 2. クラス Countdown extends Timer
//   コンストラクタの引数: Timer と同じ
//
// 上書きするメソッド label
//   引数: なし
//   戻り値: string
//     "残り60秒" の形
//   例: new Countdown(60).label() → "残り60秒"
//
// 3. within
//   引数: timers（readonly Timer[]）
//   引数: limit（number）※ 秒数の上限
//   戻り値: string[]
//     seconds が limit 以下のタイマーの label() の結果。該当がなければ []
//   条件:
//     - 秒数が短い順に並べ、同じ秒数なら入力順を保つ
//     - timers は変えない
//   例:
//     within([new Timer(20), new Countdown(20), new Timer(21), new Countdown(0)], 20)
//       → ["残り0秒", "20秒", "残り20秒"]
//
// 復習 問7、問10、問12、06章Q01問7、06章Q03問11

// ここから下に書く
