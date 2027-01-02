// 問題
// 関数を4つ書く。すべて export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isLeapYear
//   引数: year（number）※ 年
//   戻り値: boolean
//     うるう年 → true
//     それ以外 → false
//   条件:
//     - 4で割り切れる年はうるう年
//     - ただし、100で割り切れる年はうるう年ではない
//     - ただし、400で割り切れる年はうるう年
//   例: isLeapYear(2024) → true
//   例: isLeapYear(1900) → false
//   例: isLeapYear(2000) → true
//
// 2. hasText
//   引数: text（string）
//   戻り値: boolean
//     空白以外の文字が1文字以上ある → true
//     空の文字列か、空白だけ → false
//   条件: 文字数のような数値は返さない
//   例: hasText("  a ") → true
//   例: hasText("   ") → false
//
// 3. canEnter
//   引数: age（number）※ 年齢
//   引数: hasTicket（boolean）※ チケットがあれば true
//   引数: isStaff（boolean）※ スタッフなら true
//   戻り値: boolean
//     スタッフ → true
//     スタッフ以外で、チケットがあり12歳以上 → true
//     それ以外 → false
//   例: canEnter(10, false, true) → true
//   例: canEnter(11, true, false) → false
//   （図は Web の問題ページにあります）
//
// 4. canVisitFebruary
//   引数: name（string）※ 受付する人の名前
//   引数: year（number）※ 年。整数
//   引数: day（number）※ 2月の何日か。整数
//   引数: age（number）※ 年齢。整数
//   引数: ticket（boolean）※ チケットがあれば true
//   引数: staff（boolean）※ スタッフなら true
//   戻り値: boolean
//     下の条件をすべて満たす → true
//     それ以外 → false
//   条件:
//     - 年が1以上
//     - 日は1日から2月の末日まで。うるう年は29日、ほかの年は28日まで
//     - 名前に空白以外の文字がある
//     - 入場できる。スタッフも日付と名前の条件を満たす必要がある
//     - うるう年かを isLeapYear で調べる
//     - 名前は hasText、入場できるかは canEnter で調べる
//   例: canVisitFebruary("A", 2000, 29, 12, true, false) → true
//   例: canVisitFebruary("A", 1900, 29, 12, true, false) → false
//
// 復習 問8、問12、問20、01章Q04問5、01章Q05問9

export function isLeapYear() {}

export function hasText() {}

export function canEnter() {}
