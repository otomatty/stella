// 問17 LapTimer。start(t) で計測を始める（何も返さない）。lap(t) で前回（start か lap）からの差を返す。
// laps() でそれまでの差の配列を返す
//     例: start(1000)、lap(1500)、lap(1800) → laps() は [500, 300]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中の配列のコピーを返してください。
// 同じファイルに interface Clock { now(): number } を宣言し export します。
// measure(clock: Clock, jobs: readonly (() => void)[]): number[] は開始時に時計を読んで start し、
// 各処理を実行した直後に時計を読んで lap を記録します。結果と laps は配列のコピーです。
// start で前回の記録は消えます。
//
// 復習 問6、問10、問11、06章Q01問7、06章Q02問15、06章Q03問13

export class LapTimer {}
