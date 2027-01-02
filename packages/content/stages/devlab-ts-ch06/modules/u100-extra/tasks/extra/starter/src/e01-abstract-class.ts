// 問題
// 抽象クラスは new できない。継承して使う。
// abstract メソッドは宣言だけを書き、本体は子クラスで書く。
// クラスを3つ、関数を1つ書く。すべて export し、フィールド・引数・戻り値に型注釈を付ける。
//
// 1. 抽象クラス Report
//   条件: タイトルと本文の中身は子クラスで決める
//
// abstract メソッド title
//   引数: なし
//   戻り値: string
//     レポートのタイトル
//
// abstract メソッド body
//   引数: なし
//   戻り値: string[]
//     本文を1行ずつ並べた配列
//
// メソッド render
//   引数: なし
//   戻り値: string
//     最初に "# タイトル"、その後に本文を1行ずつ "- 本文" の形で並べた文字列
//   条件: title と body を使い、それぞれの行を改行（\n）でつなぐ
//
// 2. クラス SalesReport extends Report
//   コンストラクタの引数: sales（readonly number[]）※ 売上金額の配列
//
// メソッド title
//   引数: なし
//   戻り値: string
//     "売上レポート"
//
// メソッド body
//   引数: なし
//   戻り値: string[]
//     売上の件数、金額の合計の順で ["件数 3", "合計 600"] の形
//   例:
//     new SalesReport([100, 200, 300]).title() → "売上レポート"
//     new SalesReport([100, 200, 300]).body() → ["件数 3", "合計 600"]
//     new SalesReport([100, 200, 300]).render() → "# 売上レポート\n- 件数 3\n- 合計 600"
//
// 3. クラス TodoReport extends Report
//   コンストラクタの引数: todos（readonly string[]）※ ToDo の配列
//
// メソッド title
//   引数: なし
//   戻り値: string
//     "ToDo"
//
// メソッド body
//   引数: なし
//   戻り値: string[]
//     todos に要素がある → ToDo の文字列をそのまま todos の順に並べた配列
//     todos が空 → ["なし"]
//   例:
//     new TodoReport([]).title() → "ToDo"
//     new TodoReport([]).body() → ["なし"]
//
// 4. renderReports
//   引数: reports（readonly Report[]）
//   引数: include（(title: string) => boolean）※ タイトルを受け取り、含めるなら true を返す
//   戻り値: string
//     選んだレポートを入力順に空行1行（\n\n）でつないだ文字列。該当がなければ空文字 ""
//   条件: Report を継承したどのクラスでも使え、include が true のものだけ render を呼ぶ
//   例:
//     const reports = [new TodoReport([]), new SalesReport([100])];
//     renderReports(reports, (s) => s !== "ToDo")
//       → "# 売上レポート\n- 件数 1\n- 合計 100"
//
// 復習 06章Q02問12、06章Q03問6、06章Q04問12、06章Q05問14

export class Report {}

export class SalesReport {}

export class TodoReport {}
