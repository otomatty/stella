// 問13 interface Clock（now(): number）と、それを実装する class FixedClock(time)（now は常に time
// を返す）、関数 elapsedSince(clock: Clock, start: number): number（now() - start）を書く
//     例: elapsedSince(new FixedClock(1500), 1000) → 500
// 型は interface で宣言し、クラスには implements Clock を付けてください。
// 引数と戻り値には型注釈を付けてください。
// ここに Clock、FixedClock、elapsedSince を書く
//
// 追加する関数も同じファイルから export します。
// measure(clock: Clock, work: () => void): number
// 処理の前後に時計を1回ずつ読み、elapsedSince を使って経過時間を返します。
//
// 復習　問2、問9、問10、05章Q07問2、06章Q01問7、06章Q02問3
