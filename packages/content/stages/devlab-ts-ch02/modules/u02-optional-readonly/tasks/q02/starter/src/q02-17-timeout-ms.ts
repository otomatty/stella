// 問17 待ち時間をミリ秒に直し、再試行を含む最長時間を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. timeoutMs
//   引数: options（{ timeoutSeconds?: number }）※ timeoutSeconds は1回で待つ秒数
//   戻り値: number
//     timeoutSeconds が数値 → ミリ秒に直した値（0秒なら0）
//     timeoutSeconds が undefined → 30000（30秒）
//   補足: ?? が使える
//   例: timeoutMs({ timeoutSeconds: 5 }) → 5000
//   例: timeoutMs({}) → 30000
//
// 2. retryBudget
//   引数: options（{ readonly retries?: number; timeoutSeconds?: number }）※ 再試行回数と1回で待つ秒数
//   戻り値: number
//     再試行回数が0以上の整数でない → Error を投げる
//     秒数が0以上の有限な数でない → Error を投げる
//     ミリ秒に直した値が有限でない → Error を投げる
//     それ以外 → 1回の待ち時間と試行回数を掛けた値（ミリ秒）
//   条件:
//     - retries が undefined なら2。0なら再試行なし
//     - 試行回数には初回の1回も含める
//     - 1回の待ち時間は timeoutMs で求める
//     - Error のメッセージは自由
//   例: retryBudget({}) → 90000
//   例: retryBudget({ retries: 0, timeoutSeconds: 1.5 }) → 1500
//   （図は Web の問題ページにあります）
//
// 復習 問6、問12、問15、01章Q04問12、02章Q01問9

export function timeoutMs() {}
