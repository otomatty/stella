// 問題
// ToDo を管理するクラス TodoList を書いてください。型 Todo と Filter は定義済みです。
// ToDo の配列は private にし、外からは下のメソッドでしか変えられないようにする。
//
// - add(title): ToDo を足して、足した ToDo を返す。id は 1, 2, 3… と順に振る。done は false。
//   前後の空白を取り除いた title が空なら "タイトルを入力してください" の Error を投げる
// - complete(id): その ToDo を完了（done を true）にする。何も返さない。
//   見つからなければ "ToDo がありません: <id>" の Error を投げる
// - remove(id): その ToDo を消す。何も返さない。見つからなければ complete と同じ Error を投げる
// - list(filter = "all"): ToDo の配列を返す。"active" は未完了だけ、"done" は完了だけ。
//   返すのはコピー（配列も、中の ToDo も）にして、受け取った側が書き換えても中身が変わらないようにする
// - count(): { all, active, done } の件数を返す
//
// このファイルに書くクラス（export は不要）
// Counter には今の値を表す数値のフィールド count を持たせる。
// - コンストラクタ: 始めの値 start を受け取る。省略したら 0。
// - increment(): 1 増やして、増やした後の値を返す。
// - decrement(): 1 減らして、減らした後の値を返す。ただし 0 より小さくはしない。
// - reset(): 始めの値に戻す。何も返さない（始めの値を覚えておくフィールドが要る）。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付ける。
// TodoList は Counter を private なフィールドに持ち、increment() の戻り値を id にする。
// q01 で書いた Counter をこのファイルでもう一度書いてください。
// add の戻り値もコピーにしてください。
// interface TodoReader { list(filter?: Filter): Todo[] } を export し、
// TodoList は implements TodoReader とします。さらに TodoList を継承する LoggedList を export します。
// complete を上書きして親の処理を呼び、新しく完了したときだけ id を記録します。
// history(): number[] は完了順のコピーです。重ねて完了したときと例外時は記録せず、削除しても履歴は残します。
//
// 追加する関数も同じファイルから export します。
// pendingTitles(reader: TodoReader, accept: (s: string) => boolean): string[]
// 利用するクラスに依存せず、list("active") の結果から条件に合うタイトルを登録順に並べます。
//
// 復習 問15、問16、問19、06章Q01問4、06章Q02問15、06章Q03問18、06章Q04問7

class Counter {}

export type Todo = { readonly id: number; title: string; done: boolean };
export type Filter = "all" | "active" | "done";

export class TodoList {}
