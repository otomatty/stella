// 問18 RateLimiter(max, windowMs)。
// hit(time) は、time から windowMs ミリ秒前より後（time - windowMs < 記録した時刻）の受け付け回数が max
// 未満なら、受け付けて true。そうでなければ false
//     例: new RateLimiter(2, 1000) で hit(0)、hit(100) → true、hit(200) → false、hit(1100) → true
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 時刻は小さい順で、同時刻の呼び出しもあります。
// run(times: readonly number[], accept: (time: number) => void): number[] は各時刻を hit に渡し、
// 受け付けた時刻だけを accept に渡します。拒否した時刻をその順に返してください。拒否した分は枠を消費しません。
// さらに入口ごとに独立した上限を設けます。export class Gate(max: number, windowMs: number) を追加し、
// admit(key: string, time: number): boolean では key ごとに初回だけ RateLimiter を作り、
// 以後は同じインスタンスで判定します。すべての状態は private にします。
//
// 復習 問4、問6、問11、06章Q02問8、06章Q03問13、06章Q04問17

export class RateLimiter {}
