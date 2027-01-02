// 問題
// クラスを3つ、インターフェースを1つ、関数を1つ書く。Counter 以外は export し、型注釈を付ける。
// Todo 型と Filter 型は定義済み。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Counter
//   コンストラクタの引数: start（number）※ 始めの値。省略すると 0
//   フィールド: count（number）※ 今の値。始めは start
//   条件:
//     - export は不要。q01 で書いた Counter をもう一度書く
//     - start も別のフィールドに残す（名前は自由）
//     - 省略時の値は start = 0 のように引数に書き、型注釈は付けない
//
// メソッド increment
//   引数: なし
//   戻り値: number
//     count を1増やし、増やした後の値を返す
//
// メソッド decrement
//   引数: なし
//   戻り値: number
//     count を1減らし、減らした後の値を返す。0より小さくしない
//
// メソッド reset
//   引数: なし
//   戻り値: void
//     count を start に戻す
//
// 2. インターフェース TodoReader
//   メソッド: list(filter?: Filter): Todo[]
//
// 3. クラス TodoList implements TodoReader
//   フィールド: private ToDo の配列（Todo[]）※ 始めは []。名前は自由
//   フィールド: private 番号を作る Counter（Counter）※ 名前は自由
//
// メソッド add
//   引数: title（string）
//   戻り値: Todo
//     足した ToDo のコピー
//   条件:
//     - id は Counter の increment() の戻り値（1, 2, 3…）。remove した後も同じ番号を使わない
//     - title は前後の空白を除いて入れ、done は false にする
//     - 空白を除いた title が空なら、"タイトルを入力してください" の Error を投げる
//   例:
//     new TodoList().add(" 買い物 ") → { id: 1, title: "買い物", done: false }
//     new TodoList().add("  ") → Error "タイトルを入力してください" を投げる
//
// メソッド complete
//   引数: id（number）
//   戻り値: void
//     id が一致する ToDo の done を true にする
//   条件: 見つからなければ、"ToDo がありません: 99" の形の Error を投げる（99 は引数の id）
//   例: new TodoList().complete(99) → Error "ToDo がありません: 99" を投げる
//
// メソッド remove
//   引数: id（number）
//   戻り値: void
//     id が一致する ToDo を消す
//   条件: 見つからなければ、complete と同じ Error を投げる
//
// メソッド list
//   引数: filter（Filter）※ 省略すると "all"
//   戻り値: Todo[]
//     filter が "all" → すべての ToDo
//     filter が "active" → 未完了の ToDo だけ
//     filter が "done" → 完了した ToDo だけ
//   条件: 配列も中の ToDo もコピーして返す。受け取った側が書き換えても、中身は変わらない
//
// メソッド count
//   引数: なし
//   戻り値: { all: number; active: number; done: number }
//     all → すべての件数
//     active → 未完了の件数
//     done → 完了した件数
//   例:
//     const todos = new TodoList();
//     todos.add("買い物");
//     todos.add("掃除");
//     todos.complete(2);
//     todos.list("done") → [{ id: 2, title: "掃除", done: true }]
//     todos.remove(1);
//     todos.count() → { all: 1, active: 0, done: 1 }
//
// 4. クラス LoggedList extends TodoList
//   条件: 完了した id を private のフィールドに記録する（名前は自由）
//
// 上書きするメソッド complete
//   引数: id（number）
//   戻り値: void
//     親の complete を呼び、新しく完了したときだけ id を記録する
//   条件: すでに完了している ToDo のときと、Error のときは記録しない
//
// メソッド history
//   引数: なし
//   戻り値: number[]
//     記録した id のコピー。完了した順
//   条件: remove で ToDo を消しても、記録は残す
//   例:
//     const log = new LoggedList();
//     log.add("買い物");
//     log.complete(1);
//     log.complete(1);
//     log.history() → [1]
//
// 5. pendingTitles
//   引数: reader（TodoReader）
//   引数: accept（(s: string) => boolean）※ タイトルを受け取り、残すなら true を返す
//   戻り値: string[]
//     未完了で accept が true を返した ToDo のタイトル。登録順
//   条件: reader.list("active") の結果だけを使う
//   例:
//     const log = new LoggedList();
//     log.add("買い物");
//     log.add("掃除");
//     pendingTitles(log, (s) => s !== "掃除") → ["買い物"]
//
// 復習 問15、問16、問19、06章Q01問4、06章Q02問15、06章Q03問18、06章Q04問7

class Counter {}

export type Todo = { readonly id: number; title: string; done: boolean };
export type Filter = "all" | "active" | "done";

export class TodoList {}
