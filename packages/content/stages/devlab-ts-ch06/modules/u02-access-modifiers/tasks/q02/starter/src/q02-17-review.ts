// 問17 評価を集め、無効な値を知らせながら平均を求める
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Review
//   フィールド: private 評価の配列（number[]）※ 始めは []。名前は自由
//
// メソッド add
//   引数: n（number）※ 評価
//   戻り値: void
//     n が 1 以上 5 以下の整数 → 評価の配列に足す
//     それ以外 → "評価は1〜5です" の Error を投げる
//
// メソッド average
//   引数: なし
//   戻り値: number
//     登録した評価の平均。なければ 0
//   例:
//     const r = new Review();
//     r.add(4);
//     r.add(5);
//     r.average() → 4.5
//
// メソッド collect
//   引数: values（readonly number[]）※ 評価の候補
//   引数: reject（(n: number) => void）※ 登録できなかった値を受け取る
//   戻り値: number
//     以前の評価と今回登録した評価を合わせた平均。評価がなければ 0
//   条件:
//     - values の順に add に渡し、values 自体は変えない
//     - 失敗した値だけを reject に渡し、次の値へ進む
//   例:
//     const r = new Review();
//     const bad: number[] = [];
//     r.add(4);
//     r.collect([1, 0, 5], (n) => { bad.push(n); }) → 10 / 3
//     bad → [0]
//
// 復習 問8、問11、問16、04章Q05問6、05章Q02問1、06章Q01問13

export class Review {}
