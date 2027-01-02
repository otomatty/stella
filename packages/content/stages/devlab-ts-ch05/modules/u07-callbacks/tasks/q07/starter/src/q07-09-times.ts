// 問9 関数を決まった回数だけ呼ぶ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. times
//   引数: n（number）※ 呼ぶ回数。0以上の整数
//   引数: fn（(i: number) => void）※ 呼ぶ関数。0から数えた回数を受け取る
//   戻り値: void
//   条件:
//     - function で宣言し、for か for-of の中で fn を呼ぶ
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例:
//     const seen: number[] = [];
//     times(3, (i) => {
//       seen.push(i);
//     });
//     seen → [0, 1, 2]
//
// 2. buildSequence
//   引数: n（number）※ 呼ぶ回数。0以上の整数
//   引数: fn（(i: number) => number）
//   戻り値: number[]
//     0 から n − 1 までを fn に渡した結果を、順に並べた配列
//   条件: times に渡す関数の中で fn を呼び、結果を配列に足す
//   例: buildSequence(3, (i) => i * i) → [0, 1, 4]
//
// 復習 問1、問5、05章Q02問1、05章Q05問1

export function times() {}
