// 問題
// 次の3つの関数を書いてください。引数と戻り値には型注釈を付けること。
//
// 1. toBinary(n)
//    0以上の整数を2進数の文字列にする。while 文で2で割った余りを前に足していく
//    （toString(2) は使わない）。負の数か、整数でなければ Error を投げる
//    例: toBinary(10) → "1010"、toBinary(0) → "0"
//
// 2. firstPowerOver(base, limit)
//    base を1回、2回…と掛けていき、limit を初めて超えた値を返す。base が 2 未満なら Error を投げる
//    例: firstPowerOver(2, 100) → 128
//
// 3. sumUntilNegative(numbers)
//    先頭から順に足していき、負の数が出てきたらそこで止める（break）。
//    0 は飛ばす（continue）。足した数と、足した個数を { sum, count } で返す。引数は readonly number[]
//    例: sumUntilNegative([3, 0, 4, -1, 5]) → { sum: 7, count: 2 }
// firstPowerOver では、何回掛けるかが決まっていないので while 文を使います。
//
// 追加する関数も同じファイルから export します。
// binarySummary(items: readonly number[]): { binary: string; count: number; next: number }
// sumUntilNegative で0を飛ばし負の数の手前まで集計します。合計を toBinary で2進数にして、件数と、
// その合計を超える最小の2の正の整数乗を firstPowerOver で求めます。入力は整数です。
// 例　binarySummary([3,0,5,-1,3]) → {binary:"1000",count:2,next:16}
// 最初の3関数は function で宣言し、toBinary と firstPowerOver は while、
// sumUntilNegative は break と continue を使います。
//
// 復習　問3、問18、問20、04章Q01問7、04章Q02問3、04章Q03問15

export function toBinary() {}

export function firstPowerOver() {}

export function sumUntilNegative() {}
