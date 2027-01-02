// 問17 区間ごとの経過時間を記録し、処理にかかった時間を測る
// クラスとインターフェースを同じファイルに1つずつ書く。どちらも export し、フィールド・引数・戻り値に型注釈を付ける。
// 0 で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// 1. クラス LapTimer
//   条件: 前回の時刻と経過時間の記録は private のフィールドに持つ（名前は自由）
//
// メソッド start
//   引数: t（number）※ 開始時刻
//   戻り値: void
//     t から計測を始め、前回までの記録をすべて消す
//
// メソッド lap
//   引数: t（number）※ 今の時刻
//   戻り値: number
//     前回の start または lap からの経過時間
//   条件: 経過時間を記録し、次の計測の起点を t にする
//
// メソッド laps
//   引数: なし
//   戻り値: number[]
//     経過時間を記録順に並べた配列のコピー
//   例:
//     const timer = new LapTimer();
//     timer.start(1000);
//     timer.lap(1500) → 500
//     timer.lap(1800) → 300
//     timer.laps() → [500, 300]
//
// メソッド measure
//   引数: clock（Clock）※ 時刻を読む時計
//   引数: jobs（readonly (() => void)[]）※ 順に実行する処理
//   戻り値: number[]
//     処理ごとの経過時間を順に並べた配列のコピー。jobs が空なら []
//   条件:
//     - はじめに clock.now() で時刻を読み、start を呼ぶ
//     - 各処理の直後に clock.now() で時刻を読み、lap で記録する
//   例:
//     let time = 10;
//     const clock: Clock = { now: () => time };
//     const timer = new LapTimer();
//     const jobs = [() => { time += 5; }];
//     timer.measure(clock, jobs) → [5]
//     timer.measure(clock, []) → []
//     timer.laps() → []
//
// 2. インターフェース Clock
//   メソッド: now(): number
//
// 復習 問6、問10、問11、06章Q01問7、06章Q02問15、06章Q03問13

export class LapTimer {}
