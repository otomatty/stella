// 問12 最後に入れた数から取り出せる入れ物を作る
// 次の関数を書く。戻り値に型注釈を付け、各プロパティの関数の型を書く。
//
// makeStack
//   引数: なし
//   戻り値: { push: (n: number) => void; pop: () => number | undefined; size: () => number }
//     push → n を末尾に積む関数。何も返さない
//     pop → 最後に積んだ値を取り除いて返す関数。空なら undefined
//     size → 今残っている値の数を返す関数。空なら 0
//   条件: 空から始め、外側の関数の変数に値を入れ、作ったものごとに分ける
//   例:
//     const s = makeStack();
//     const other = makeStack();
//     s.push(0);
//     s.push(2);
//     other.pop() → undefined
//     s.size() → 2
//     [s.pop(), s.pop(), s.pop(), s.size()] → [2, 0, undefined, 0]
//
// 復習 問7、問10、問11、05章Q02問3、05章Q05問16

export function makeStack() {}
