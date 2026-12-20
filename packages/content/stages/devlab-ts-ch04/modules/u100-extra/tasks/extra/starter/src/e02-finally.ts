// 問題
// try-catch に finally を付けると、例外が出ても出なくても、最後に必ず実行される処理を書けます。
// ファイルを開いたら必ず閉じる、のような「後片付け」に使います。
//
// processAll(inputs) を書いてください。引数は readonly string[]。
// それぞれの文字列を JSON.parse で読み、結果が数値なら合計に足す。
// - 読めたが数値でなければ、"数値ではありません: <input>" の Error を投げ、それを catch して、
// その message を errors に足す
// - JSON として読めなければ、"読めません: <input>" を errors に足す
// - 成功しても失敗しても、finally で log に "done: <input>" を足す
// 戻り値は { total: number; errors: string[]; log: string[] }
//
// 例: processAll(["1", "x", '"a"', "2"])
//     → { total: 3,
//         errors: ["読めません: x", '数値ではありません: "a"'],
//         log: ["done: 1", "done: x", 'done: "a"', "done: 2"] }
//
// 追加する関数も同じファイルから export します。
// runUntilEnd(lines: readonly string[]): { total: number; errors: string[]; log: string[] }
// 前後の空白を除いた結果が空なら読み飛ばし、END なら終了します。
// 残りの整えた行だけを processAll で処理してください。
// 例 runUntilEnd([" 2 "," ","x","null","-1"," END ","7"]) → {total:1,errors:["読めません: x",
//   "数値ではありません: null"],log:["done: 2","done: x","done: null","done: -1"]}
//
// 復習 04章Q03問15、04章Q04問11、04章Q05問20、04章Q06問20、04章Q08問20

export function processAll() {}
