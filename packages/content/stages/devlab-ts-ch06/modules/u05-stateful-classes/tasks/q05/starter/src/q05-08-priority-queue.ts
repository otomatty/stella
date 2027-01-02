// 問8 優先度がいちばん高いタスクから取り出す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス PriorityQueue
//   条件: タスクと優先度は private のフィールドに持つ（名前は自由）
//
// メソッド enqueue
//   引数: task（string）
//   引数: priority（number）※ 優先度。負の数も受け付ける
//   戻り値: void
//     task を priority と一緒に足す
//
// メソッド dequeue
//   引数: なし
//   戻り値: string | undefined
//     タスクがある → priority がいちばん大きいタスクを除き、その名前を返す
//     タスクがない → undefined
//   条件: priority が同じなら先に入れた方を取り出す
//   例:
//     const queue = new PriorityQueue();
//     queue.enqueue("a", -2);
//     queue.enqueue("b", -1);
//     queue.enqueue("c", -1);
//     queue.dequeue() → "b"
//     queue.dequeue() → "c"
//
// 復習 問1、問6、06章Q01問10、06章Q03問16

export class PriorityQueue {}
