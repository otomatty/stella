// 問19 容量を超えないタンクを作り、別のタンクへ水を移す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
// 0 で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// クラス Tank
//   コンストラクタの引数: capacity（number）※ 容量。0以上の整数。readonly のフィールド capacity に入れる
//   フィールド: private 量（number）※ 始めは 0。名前は自由
//
// メソッド refill
//   引数: n（number）※ 足す量。0以上の整数
//   戻り値: number
//     n を足した後の量。capacity を超える分は足さない
//   例:
//     const t = new Tank(50);
//     t.refill(30) → 30
//     t.refill(30) → 50
//
// メソッド transfer
//   引数: to（Tank）※ 移す先のタンク
//   引数: n（number）※ 移したい量。0以上の整数
//   戻り値: number
//     実際に移した量
//   条件:
//     - 移す量は、n、自分の量、to の空きのうち、いちばん小さいもの
//     - to が自分自身のときは、移さずに 0 を返す
//   例:
//     const a = new Tank(9);
//     const b = new Tank(5);
//     a.refill(6);
//     a.transfer(b, 9) → 5
//     a.refill(0) → 1
//
// 復習 問7、問10、問11、04章Q01問3、06章Q01問17

export class Tank {}
