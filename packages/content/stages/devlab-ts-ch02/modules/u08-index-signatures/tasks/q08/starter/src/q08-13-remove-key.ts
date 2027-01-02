// 問13 key を除いた、新しいオブジェクトを返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// removeKey
//   引数: record（{ [key: string]: number }）
//   引数: key（string）
//   戻り値: { [key: string]: number }
//     key が登録されている → その項目を除いた新しい表
//     key が登録されていない → 元と同じ中身の新しい表
//   条件:
//     - 表に登録された項目を Object.entries で取り出す
//     - toString・constructor・__proto__ もほかのキーと同じように扱う
//     - 元の record は変えない
//   補足: キーと値のペアから表を作るには Object.fromEntries が使える
//   例: removeKey({ a: 1, b: 2 }, "a") → { b: 2 }
//   例: removeKey({ a: 0 }, "x") → { a: 0 }
//
// 復習 問3、問9、問12、02章Q05問13

export function removeKey() {}
