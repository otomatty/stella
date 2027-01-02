// 問2 曲を登録した順に繰り返し取り出す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
// 0 で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// クラス Playlist
//   条件: 曲の並びと今の位置は private のフィールドに持つ（名前は自由）
//
// メソッド add
//   引数: song（string）
//   戻り値: void
//     song を曲の並びの末尾に足す
//
// メソッド next
//   引数: なし
//   戻り値: string | undefined
//     曲がある → 先頭から登録順に1曲ずつ返す。最後の次は先頭に戻る
//     曲がない → undefined
//   例:
//     const list = new Playlist();
//     list.add("A");
//     list.add("B");
//     list.next() → "A"
//     list.next() → "B"
//     list.next() → "A"
//
// 復習 問1、06章Q01問10、06章Q02問3

export class Playlist {}
