// 問10 先に入れた文字列から順に取り出す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス TextQueue
//   フィールド: items（string[]）※ 始めは []
//
// メソッド enqueue
//   引数: text（string）
//   戻り値: void
//     items の末尾に text を足す
//
// メソッド dequeue
//   引数: なし
//   戻り値: string | undefined
//     空 → undefined
//     それ以外 → items の先頭を取り除いて返す
//
// メソッド take
//   引数: n（number）※ 最大件数。0以上の整数
//   戻り値: string[]
//     先頭から最大 n 件を取り出した配列。n が 0 なら []
//   条件:
//     - dequeue を使い、残りがなければそこで止める
//     - 空文字も1件に数える
//   例:
//     const q = new TextQueue();
//     q.enqueue("");
//     q.enqueue("b");
//     q.enqueue("c");
//     q.take(2) → ["", "b"]
//     q.dequeue() → "c"
//
// 復習 問4、問9、04章Q04問11、05章Q03問19

export class TextQueue {}
