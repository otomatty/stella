// 問題
// 次の3つの関数を書いてください。引数と戻り値には型注釈を付けること。
//
// 1. isLeapYear(year)
//    うるう年なら true を返す
//    - 4で割り切れる年はうるう年
//    - ただし、100で割り切れる年はうるう年ではない
//    - ただし、400で割り切れる年はうるう年
//    例: isLeapYear(2024) → true、isLeapYear(1900) → false、isLeapYear(2000) → true
//
// 2. hasText(text)
//    空白以外の文字が1文字でもあれば true、なければ false を返す
//    例: hasText("  a ") → true、hasText("   ") → false
//    条件: 戻り値は true か false にする。text.trim().length のような数値を返さない
//
// 3. canEnter(age, hasTicket, isStaff)
//    イベント会場に入れるなら true を返す
//    - スタッフは、いつでも入れる
//    - スタッフでない人は、チケットを持っていて、かつ12歳以上なら入れる
//
// 追加する関数も同じファイルから export します。
// canVisitFebruary(name: string, year: number, day: number, age: number, ticket: boolean,
//   staff: boolean): boolean
// 2月限定イベントの受付です。年・日・年齢は整数です。年が1以上、日がその年の2月に存在する、
// 名前が空白だけではない、入場できる、のすべてを確認します。日付と名前の確認はスタッフにも必要です。
// 上の3関数を組み合わせてください。
// 例　canVisitFebruary("A",2000,29,12,true,false) → true
//
// 復習　問8、問12、問20、01章Q04問5、01章Q05問9

export function isLeapYear() {}

export function hasText() {}

export function canEnter() {}
