// 問3 name の点数を score にした、新しいオブジェクトを返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// setScore
//   引数: scores（{ [name: string]: number }）
//   引数: name（string）
//   引数: score（number）
//   戻り値: { [name: string]: number }
//     ほかの点数を残し、name の点数を score にした新しい表
//   条件:
//     - name があれば上書きし、なければ追加する
//     - 元の scores は変えない
//     - __proto__ も普通の名前と同じように扱う
//   例: setScore({ 山田: 80 }, "佐藤", 70) → { 山田: 80, 佐藤: 70 }
//   例: setScore({ 山田: 80 }, "山田", 0) → { 山田: 0 }
//   （図は Web の問題ページにあります）
//
// 復習 問1、問2、02章Q03問2

export function setScore() {}
