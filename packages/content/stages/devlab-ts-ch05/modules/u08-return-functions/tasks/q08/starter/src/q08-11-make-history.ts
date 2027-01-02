// 問11 文字列を追加して読み返せる履歴を作る
// 次の関数を書く。戻り値に型注釈を付け、各プロパティの関数の型を書く。
//
// makeHistory
//   引数: なし
//   戻り値: { add: (text: string) => void; list: () => string[] }
//     add → text を履歴の末尾に足す関数。何も返さない
//     list → 呼んだ時点の履歴を、新しい配列にコピーして返す関数
//   条件:
//     - 履歴は空から始め、外側の関数の変数に置く。履歴は作ったものごとに分ける
//     - 返した配列を変えても履歴は変わらず、履歴を追加しても以前返した配列は変わらない
//   例:
//     const h = makeHistory();
//     h.add("a");
//     const saved = h.list();
//     h.add("b");
//     saved → ["a"]
//     saved.push("x");
//     h.list() → ["a", "b"]
//
// 復習 問7、問8、問9、05章Q02問1、05章Q05問16

export function makeHistory() {}
