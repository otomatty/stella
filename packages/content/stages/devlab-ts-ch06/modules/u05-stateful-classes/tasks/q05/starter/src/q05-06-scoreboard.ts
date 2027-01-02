// 問6 人ごとに最高点を記録し、点数の高い順に名前を並べる
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Scoreboard
//   条件: 点数の記録は private のフィールドに持つ（名前は自由）
//
// メソッド record
//   引数: name（string）
//   引数: score（number）
//   戻り値: void
//     name の点数を記録する
//
// メソッド best
//   引数: name（string）
//   戻り値: number | undefined
//     name の最高点。記録がなければ undefined
//
// メソッド top
//   引数: n（number）※ 返す人数の上限
//   戻り値: string[]
//     最高点が高い順に、上から n 人までの名前を並べた新しい配列
//   条件:
//     - 同点なら、その人の点数を最初に記録した順に並べる
//     - n が 0 なら []。n 人に満たなければ、記録した人全員を返す
//   例:
//     const board = new Scoreboard();
//     board.record("10", 0);
//     board.record("2", 2);
//     board.record("10", 2);
//     board.record("2", 1);
//     board.best("2") → 2
//     board.top(2) → ["10", "2"]
//
// 復習 問1、問5、06章Q02問14、06章Q03問16

export class Scoreboard {}
