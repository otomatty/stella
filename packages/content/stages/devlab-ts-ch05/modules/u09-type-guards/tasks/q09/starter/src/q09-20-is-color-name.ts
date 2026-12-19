// 問20 【型ガード】文字列が "red"、"green"、"blue" のどれかか。戻り値の型は value is "red" | "green" | "blue"
//
// 入力: value（string）
// 出力: 真偽値。value が "red"、"green"、"blue" のどれかなら true、そうでなければ false
// 例:
//   isColorName("red") → true
//   isColorName("pink") → false
// 条件:
//   - 戻り値の型は型述語（value is …）にする
//   - 引数に型注釈を付ける
//   - any は使わない
//
// 追加する関数も同じファイルから export します。
// colorHistory({ limit=3 }: { limit?: number },
//   onReject: (x: unknown) => void): (...values: unknown[]) => ("red" | "green" | "blue")[]
// 作成した関数は、文字列の前後の空白を取り小文字にしてから isColorName で判定します。
// 無効なら元の値で onReject を1回呼びます。
// 有効な色だけを出現順に重複も含め直近 limit 件（0以上の整数）記憶して、毎回コピーを返します。
//
// 復習　問11、問17、問19、05章Q01問17、05章Q05問18、05章Q06問5、05章Q08問11

export function isColorName() {}
