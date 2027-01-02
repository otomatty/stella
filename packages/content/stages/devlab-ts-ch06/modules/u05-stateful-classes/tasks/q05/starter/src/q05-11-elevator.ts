// 問11 エレベーターを動かし、止まった階を記録する
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Elevator
//   コンストラクタの引数: floors（number）※ 最上階。private のフィールドに入れる（名前は自由）
//   条件: 止まった階は private のフィールドに持つ（名前は自由）。最初は1階
//
// メソッド goTo
//   引数: floor（number）※ 移動する階
//   戻り値: void
//     1〜floors の範囲内 → floor に移動し、止まった階として記録する
//     1〜floors の範囲外 → "その階はありません" の Error を投げる
//
// メソッド current
//   引数: なし
//   戻り値: number
//     今いる階
//   例:
//     const e = new Elevator(5);
//     e.goTo(3);
//     e.current() → 3
//
// メソッド history
//   引数: なし
//   戻り値: number[]
//     止まった階を順に並べた配列のコピー。最初の1階も含める
//
// メソッド visit
//   引数: stops（readonly number[]）※ 訪ねる階の並び
//   引数: reject（(n: number) => void）※ 存在しない階を受け取る関数
//   戻り値: number
//     訪ね終わった時点でいる階。stops が空なら今いる階
//   条件: 各階を順に goTo で訪ねる。存在しない階は reject に渡して続ける
//   例:
//     const e = new Elevator(4);
//     const rejected: number[] = [];
//     const reject = (n: number): void => { rejected.push(n); };
//     e.visit([0, 4, 2], reject) → 2
//     rejected → [0]
//     e.history() → [1, 4, 2]
//
// 復習 問3、問4、問9、06章Q02問17、06章Q04問17

export class Elevator {}
