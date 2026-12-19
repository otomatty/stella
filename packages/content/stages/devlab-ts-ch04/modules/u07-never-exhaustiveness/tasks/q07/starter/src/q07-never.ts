// 問題
// 図形を表す型 Shape と、タスクの状態を表す型 TaskStatus は定義済みです。
//
// 1. assertNever(value) を書いてください
//    引数の型は never、戻り値の型も never。呼ばれたら Error を投げる（メッセージは自由）。
//    switch の default でこれを呼ぶと、case の書き忘れが型エラーで分かるようになる
//
// 2. area(shape) を書いてください。面積を返す
//    円は Math.PI × 半径 × 半径、正方形は 1辺 × 1辺、三角形は 底辺 × 高さ ÷ 2。
//    switch で kind ごとに分け、default では assertNever(shape) を返すこと
//
// 3. statusLabel(status) を書いてください
//    "todo" は "未着手"、"doing" は "作業中"、"review" は "確認待ち"、"done" は "完了"。
//    同じく switch の default で assertNever を使うこと
//
// 説明すること（答えは、この下に // のコメントで書く）
// - TaskStatus に "archived" を足すと、どこにどんなエラーが出るか（試したら元に戻す）
//
// 追加する関数も同じファイルから export します。
// reviewArea(items: readonly { shape: Shape; status: TaskStatus }[], minimum: unknown): string[]
// 下限が有限の0以上の数でなければ Error。完了済みを除き、area が下限以上のものだけ、
// statusLabel と面積（小数第1位まで）を元の順で表示します。
// 例　reviewArea([{shape:{kind:"circle",radius:1},status:"review"},{shape:{kind:"square",size:5},
//   status:"done"}],3) → ["確認待ち: 3.1"]
// area、statusLabel は function で宣言し、switch の default で判定対象の変数をそのまま assertNever
// に渡してください。
//
// 復習　問7、問11、問19、04章Q02問20、04章Q03問15、04章Q05問1、04章Q06問3

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "triangle"; base: number; height: number };

export type TaskStatus = "todo" | "doing" | "review" | "done";

export function assertNever() {}

export function area() {}

export function statusLabel() {}
