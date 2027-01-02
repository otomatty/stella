// 問7 本の貸し出しと返却を記録する
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Library
//   条件: 本の題名と貸し出し状況は private のフィールドに持つ（名前は自由）
//
// メソッド addBook
//   引数: title（string）
//   戻り値: void
//     title の本を貸し出せる状態で登録する
//
// メソッド borrow
//   引数: title（string）
//   戻り値: void
//     貸し出せる本を貸出中にする
//   条件:
//     - 本がなければ、"本がありません: A" の形の Error を投げる
//     - 貸出中なら、"貸出中です: A" の形の Error を投げる
//     - どちらのメッセージも A の位置に title を入れる
//
// メソッド giveBack
//   引数: title（string）
//   戻り値: void
//     title の本を貸し出せる状態に戻す。本がなければ何もしない
//
// メソッド available
//   引数: なし
//   戻り値: string[]
//     貸し出せる本の題名を、登録順に並べた新しい配列。なければ []
//   例:
//     const lib = new Library();
//     lib.addBook("A");
//     lib.addBook("B");
//     lib.borrow("A");
//     lib.available() → ["B"]
//     lib.giveBack("A");
//     lib.available() → ["A", "B"]
//
// 復習 問5、問6、06章Q02問18

export class Library {}
