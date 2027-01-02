// 問13 時計を読み、処理にかかった時間を測る
// インターフェースを1つ、クラスを1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース Clock
//   メソッド: now(): number
//
// 2. クラス FixedClock implements Clock
//   コンストラクタの引数: time（number）※ 時計が返す時刻
//
// メソッド now
//   引数: なし
//   戻り値: number
//     いつ呼んでも time
//   例: new FixedClock(1500).now() → 1500
//
// 3. elapsedSince
//   引数: clock（Clock）
//   引数: start（number）※ 開始時刻
//   戻り値: number
//     clock.now() から start を引いた値
//   例: elapsedSince({ now: () => 10 }, 4) → 6
//
// 4. measure
//   引数: clock（Clock）
//   引数: work（() => void）※ 時間を測る処理
//   戻り値: number
//     処理の後の時刻から処理の前の時刻を引いた値
//   条件:
//     - 時計を読み、work を1回呼んでから、もう一度だけ時計を読む
//     - 処理の後の読み取りと計算は elapsedSince で行う
//   例:
//     const times = [1000, 1500];
//     measure({ now: () => times.shift() ?? 0 }, () => undefined) → 500
//
// 復習 問2、問9、問10、05章Q07問2、06章Q01問7、06章Q02問3

// ここから下に書く
