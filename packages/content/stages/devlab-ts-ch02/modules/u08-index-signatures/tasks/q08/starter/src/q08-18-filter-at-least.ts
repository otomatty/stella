// 問18 下限以上の項目を選び、得点の高い順に並べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. filterAtLeast
//   引数: record（{ [key: string]: number }）
//   引数: min（number）※ 残す値の下限
//   戻り値: { [key: string]: number }
//     値が min 以上の項目だけを残した新しい表
//   条件:
//     - 表に登録された項目を Object.entries で取り出す
//     - toString・constructor・__proto__ もほかのキーと同じように扱う
//   補足: キーと値のペアから表を作るには Object.fromEntries が使える
//   例: filterAtLeast({ a: 1, b: 5, c: 3 }, 3) → { b: 5, c: 3 }
//   例: filterAtLeast({ ["__proto__"]: 3, a: 2 }, 3) → { ["__proto__"]: 3 }
//
// 2. honors
//   引数: scores（{ [name: string]: number }）
//   引数: min（number）※ 残す得点の下限
//   戻り値: [string, number][]
//     [名前, 得点] を得点の高い順に並べた配列。該当する人がいなければ []
//   条件:
//     - 下限以上の人は filterAtLeast で選ぶ
//     - 同点なら元の表の Object.entries の順を保つ
//     - 元の scores は変えない
//   例: honors({ a: 65, b: 90, c: 90, d: 60 }, 65) → [["b", 90], ["c", 90], ["a", 65]]
//   例: honors({ x: 0, y: -1 }, 0) → [["x", 0]]
//   （図は Web の問題ページにあります）
//
// 復習 問10、問12、問15、02章Q04問7、02章Q05問9、02章Q06問17

export function filterAtLeast() {}
