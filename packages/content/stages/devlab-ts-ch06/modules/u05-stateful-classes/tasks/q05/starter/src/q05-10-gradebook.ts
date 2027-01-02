// 問10 点数を記録し、平均点と合格した生徒を出す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Gradebook
//   条件: 生徒の名前と点数は private のフィールドに持つ（名前は自由）
//
// メソッド add
//   引数: student（string）※ 生徒の名前
//   引数: score（number）※ 点数。0点も記録する
//   戻り値: void
//     student と score の組を足す
//
// メソッド average
//   引数: なし
//   戻り値: number
//     記録した点数の平均。記録がなければ 0
//
// メソッド passed
//   引数: border（number）※ 合格に必要な点数
//   戻り値: string[]
//     border 点以上の生徒の名前を、足した順に並べた新しい配列
//   例:
//     const book = new Gradebook();
//     book.add("山田", 80);
//     book.add("佐藤", 50);
//     book.average() → 65
//     book.passed(80) → ["山田"]
//
// 復習 問5、問6、05章Q10問11、06章Q02問17、06章Q03問5

export class Gradebook {}
