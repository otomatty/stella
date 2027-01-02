// 問3 配列の要素とその番号を順に渡す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// eachWithIndex
//   引数: items（readonly string[]）
//   引数: fn（(item: string, index: number) => void）※ 要素と0から数えた番号を受け取る
//   戻り値: void
//   条件:
//     - function で宣言し、for か for-of の中で fn を呼ぶ
//     - 先頭から順に、同じ値でも要素ごとに1回呼ぶ。空なら呼ばない
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例:
//     const seen: string[] = [];
//     eachWithIndex(["a", "b"], (item, index) => {
//       seen.push(`${index}:${item}`);
//     });
//     seen → ["0:a", "1:b"]
//
// 復習 問1、問2、05章Q02問1

export function eachWithIndex() {}
