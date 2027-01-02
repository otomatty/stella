// 問16 ToDo を登録し、条件に合う未完了の ToDo を完了にする
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス TodoStore
//   条件: ToDo のデータは private のフィールドに持つ（名前は自由）
//
// メソッド add
//   引数: title（string）
//   戻り値: number
//     足した ToDo の id。1から順に付ける
//   条件: 足した ToDo は未完了にする。同じ title でも別々に登録する
//
// メソッド toggle
//   引数: id（number）
//   戻り値: void
//     id が一致する ToDo の完了と未完了を切り替える
//   条件: 見つからなければ、"ToDo がありません: 9" の形の Error を投げる（9 は id）
//
// メソッド remaining
//   引数: なし
//   戻り値: number
//     未完了の ToDo の件数
//
// メソッド completeWhere
//   引数: test（(title: string) => boolean）※ タイトルを受け取り、完了にするなら true を返す
//   戻り値: number[]
//     今回完了した ToDo の id を登録順に並べた配列。該当がなければ []
//   条件:
//     - 未完了の ToDo だけを、登録順に test で判定する
//     - test が true を返した ToDo を toggle で完了にする
//   例:
//     const store = new TodoStore();
//     store.add("A");
//     store.add("B");
//     store.add("A");
//     store.toggle(1);
//     store.completeWhere((t) => t === "A") → [3]
//     store.remaining() → 1
//
// 復習 問7、問14、問15、06章Q01問16、06章Q02問15、06章Q03問12

export class TodoStore {}
