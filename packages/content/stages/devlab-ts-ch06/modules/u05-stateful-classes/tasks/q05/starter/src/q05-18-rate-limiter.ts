// 問18 一定時間に受け付ける回数を入口ごとに制限する
// クラスを2つ書く。どちらも export し、フィールド・引数・戻り値に型注釈を付ける。
//
// 1. クラス RateLimiter
//   コンストラクタの引数: max（number）※ 上限回数。private のフィールドに入れる（名前は自由）
//   コンストラクタの引数: windowMs（number）※ 数える範囲の長さ（ミリ秒）。private のフィールドに入れる（名前は自由）
//   条件: 受け付けた時刻は private のフィールドに持つ（名前は自由）
//
// メソッド hit
//   引数: time（number）※ 今の時刻。小さい順に渡され、同じ時刻もある
//   戻り値: boolean
//     範囲内で受け付けた回数が max 未満 → time を記録して true
//     それ以外 → 記録せず false
//   条件:
//     - time - windowMs < 記録した時刻 を満たす記録だけを数える
//     - 拒否した分は数えない。max が 0 なら常に false
//   例:
//     const limiter = new RateLimiter(2, 1000);
//     limiter.hit(0) → true
//     limiter.hit(100) → true
//     limiter.hit(200) → false
//     limiter.hit(1100) → true
//
// メソッド run
//   引数: times（readonly number[]）※ 小さい順の時刻。同じ時刻もある
//   引数: accept（(time: number) => void）※ 受け付けた時刻を受け取る関数
//   戻り値: number[]
//     拒否した時刻を times の順に並べた配列
//   条件: 各時刻を順に hit に渡し、true だった時刻だけ accept に渡す
//   例:
//     const limiter = new RateLimiter(2, 10);
//     const accepted: number[] = [];
//     const accept = (t: number): void => { accepted.push(t); };
//     limiter.run([0, 0, 1, 10], accept) → [1]
//     accepted → [0, 0, 10]
//
// 2. クラス Gate
//   コンストラクタの引数: max（number）※ 入口ごとの上限。private のフィールドに入れる（名前は自由）
//   コンストラクタの引数: windowMs（number）※ 数える範囲の長さ（ミリ秒）。private のフィールドに入れる（名前は自由）
//   条件: 入口ごとの RateLimiter は private のフィールドに持つ（名前は自由）
//
// メソッド admit
//   引数: key（string）※ 入口を区別する名前
//   引数: time（number）※ 今の時刻
//   戻り値: boolean
//     key に対応する RateLimiter の hit(time) の結果
//   条件: key ごとに初回だけ max と windowMs で RateLimiter を作り、以後は同じものを使う
//   例:
//     const gate = new Gate(1, 4);
//     gate.admit("東", 0) → true
//     gate.admit("西", 1) → true
//     gate.admit("東", 2) → false
//     gate.admit("東", 4) → true
//
// 復習 問4、問6、問11、06章Q02問8、06章Q03問13、06章Q04問17

export class RateLimiter {}
