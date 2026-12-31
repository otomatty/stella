// 問題
// try-catch の finally は、例外の有無に関係なく最後に実行される。
// 開いたファイルを閉じるなど、必ず行う後片付けに使う。
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. processAll
//   引数: inputs（readonly string[]）
//   戻り値: { total: number; errors: string[]; log: string[] }
//     total → 読み取れた数値の合計。数値がなければ 0
//     errors → 失敗した入力のメッセージ。なければ []
//     log → 入力ごとの "done: <input>"。入力がなければ []
//   条件:
//     - 入力順に JSON.parse で読み取る
//     - JSON として読めなければ "読めません: <input>" を errors に足す
//     - 読めても数値以外なら "数値ではありません: <input>" の Error を投げ、catch で message を足す
//     - 成功・失敗に関係なく、finally で log に記録する
//     - <input> は元の文字列。失敗の後も次の入力へ進む
//   例:
//     inputs: ["1", "x", '"a"', "2"]
//     結果: {
//       total: 3,
//       errors: ["読めません: x", '数値ではありません: "a"'],
//       log: ["done: 1", "done: x", 'done: "a"', "done: 2"],
//     }
//
// 2. runUntilEnd
//   引数: lines（readonly string[]）
//   戻り値: { total: number; errors: string[]; log: string[] }
//     対象の行を processAll で処理した結果
//   条件:
//     - 前後の空白を除き、空の行は飛ばす
//     - "END" で終了し、その行と後続の行は処理しない
//     - 整えた行だけを入力順に processAll に渡す
//   例:
//     lines: [" 2 ", " ", "x", "null", "-1", " END ", "7"]
//     結果: {
//       total: 1,
//       errors: ["読めません: x", "数値ではありません: null"],
//       log: ["done: 2", "done: x", "done: null", "done: -1"],
//     }
//   例: runUntilEnd(["END"]) → { total: 0, errors: [], log: [] }
//
// 復習 04章Q03問15、04章Q04問11、04章Q05問20、04章Q06問20、04章Q08問20

export function processAll() {}
