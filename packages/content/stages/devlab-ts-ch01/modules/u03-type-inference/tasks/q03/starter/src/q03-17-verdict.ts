// 問17 受験したかどうかと点数をもとに合否を判定する
// 次の関数を書く。引数に型注釈を付け、戻り値には付けない。
//
// verdict
//   引数: taken（boolean）※ 受験したら true
//   引数: score（number）※ 点数
//   戻り値: 型注釈は書かない。boolean | undefined に推論される
//     未受験か、点数が0〜100の範囲外 → undefined
//     受験済みで60〜100点 → true
//     受験済みで0点以上60点未満 → false
//   条件: 関数の中の変数にも型注釈は書かない
//   例: verdict(true, 60) → true
//   例: verdict(true, 0) → false
//   例: verdict(false, 90) → undefined
//
// 復習 問9、問12、問14、01章Q02問19

export function verdict() {}
