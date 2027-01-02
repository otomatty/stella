// 問10 床の面積から必要なタイルの枚数を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. rectArea
//   引数: rect（{ width: number; height: number }）※ 長方形
//   戻り値: number
//     幅 × 高さ
//   補足: 型に type で名前を付けてもよい
//   例: rectArea({ width: 3, height: 4 }) → 12
//
// 2. tileCount
//   引数: rect（{ width: number; height: number }）※ 床。幅と高さは0以上
//   引数: area（number）※ タイル1枚の面積。正の数
//   戻り値: number
//     床の面積が0 → 0
//     それ以外 → 床の面積を area で割り、整数に切り上げた枚数
//   条件: 床の面積は rectArea で求める
//   例: tileCount({ width: 4, height: 3 }, 5) → 3
//   例: tileCount({ width: 4, height: 3 }, 6) → 2
//   （図は Web の問題ページにあります）
//
// 復習 問3、問9、01章Q02問5、01章Q04問3

export function rectArea() {}
