// 問9 配列の要素をハイフンでつなぐ
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// joinWithDash
//   引数: items（readonly string[]）
//   戻り値: string
//     要素がある → 要素の間に "-" を入れてつないだ文字列
//     要素が1つだけなら区切りを入れず、その要素を返す
//     空の配列 → ""
//   条件:
//     - function で宣言し、番号も使うところは for か for-of で繰り返す
//     - 空文字も要素の1つとして扱う
//     - join、map、filter、reduce、forEach は使わない
//   例: joinWithDash(["a", "b", "c"]) → "a-b-c"
//   例: joinWithDash(["", "b", ""]) → "-b-"
//
// 復習 問2、問6、02章Q04問11

export function joinWithDash() {}
