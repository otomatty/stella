// 問15 ためた文字列を区切って取り出す
// クラスを1つ書く。export し、フィールド・必須の引数・戻り値に型注釈を付ける。
// "" で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// クラス TextBuffer
//   フィールド: text（string）※ 始めは ""
//
// メソッド append
//   引数: s（string）
//   戻り値: void
//     text の末尾に s を足す
//
// メソッド clear
//   引数: なし
//   戻り値: void
//     text を "" にする
//
// メソッド length
//   引数: なし
//   戻り値: number
//     text の文字数
//
// メソッド flush
//   引数: separator（string）※ 区切り文字。省略すると ","
//   戻り値: string[]
//     text を区切った順の配列。中身が空なら []
//   条件:
//     - 省略時の値は separator = "," のように引数に書き、型注釈は付けない
//     - 各要素の前後の空白を除き、空になった要素は飛ばす
//     - 最後に clear() で text を空にする
//   例:
//     const b = new TextBuffer();
//     b.append(" a, , b ");
//     b.flush() → ["a", "b"]
//     b.length() → 0
//     b.flush() → []
//     b.append("p/q");
//     b.flush("/") → ["p", "q"]
//     b.append("残り");
//     b.clear();
//     b.length() → 0
//
// 復習 問4、問9、問12、05章Q04問16、05章Q07問4

export class TextBuffer {}
