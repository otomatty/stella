// 問20 start から始めて、steps の関数を前から順に then でつなぎ、最後の値を返す
//     例: chainSteps(1, [n を1足す, n を2倍]) → 4 で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。
//
// 追加する関数も同じファイルから export します。
// runPlans(starts: readonly number[], steps: readonly ((n: number) => Promise<number>)[],
//   done: (index: number) => void): Promise<{ values: number[]; failures: number[] }>
// 各開始値に対して chainSteps を同時に始めます。各列の中では前から順に結果を引き継ぎ、
// 最初の失敗でその列だけを止めます。
// 列が終わるたびに成功・失敗の両方で done に0始まりの位置を1回渡します。
// 全列が終わったら成功値と失敗位置をそれぞれ入力順に返します。
// 関数は function で宣言します。この問全体で async と await は使いません。
//
// 復習 問15、問16、問18、05章Q08問19、07章Q06問18、07章Q08問3

export function chainSteps() {}
