// 問12 点数を足し、1回ずつ元に戻せるクラスを作る
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
// 0 で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// クラス Score
//   フィールド: points（number）※ 今の点数。始めは 0
//   条件: 足す直前の点数を、毎回配列のフィールドに残す（フィールドの名前は自由）
//
// メソッド add
//   引数: n（number）※ 足す点数。負の数もある
//   戻り値: void
//     points に n を足す
//   例:
//     const s = new Score();
//     s.add(10);
//     s.add(5);
//     s.points → 15
//
// メソッド undo
//   引数: なし
//   戻り値: boolean
//     戻せる add がある → points を直前の add の前の値に戻して true
//     戻せる add がない → 何もせず false
//   例:
//     const s = new Score();
//     s.add(10);
//     s.undo() → true
//     s.points → 0
//     s.undo() → false
//
// メソッド reset
//   引数: なし
//   戻り値: void
//     points を 0 に戻し、残した点数も消す
//   例:
//     const s = new Score();
//     s.add(3);
//     s.reset();
//     s.undo() → false
//
// 復習 問8、問9、問10、04章Q01問5、04章Q03問8

export class Score {}
