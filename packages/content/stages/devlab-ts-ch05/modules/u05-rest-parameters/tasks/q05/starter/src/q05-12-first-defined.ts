// 問12 undefined でない最初の値を探す
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. firstDefined
//   引数: ...values（(string | undefined)[]）※ 個数は自由
//   戻り値: string | undefined
//     undefined でない最初の値。なければ undefined
//   条件: 空文字は値として扱う
//   例: firstDefined(undefined, "a", "b") → "a"
//
// 2. nameFrom
//   引数: fallback（string）※ 名前が見つからないときに使う値
//   引数: ...names（(string | undefined)[]）※ 名前の候補。個数は自由
//   戻り値: string
//     前後の空白を除いても空にならない最初の名前 → 空白を除いた名前
//     該当する名前がない → fallback
//   条件: 空になった名前は undefined に変えて、firstDefined に渡す
//   例: nameFrom("匿名", undefined, " ", " 海 ", "星") → "海"
//
// 復習 問5、問8、問9、05章Q03問1、05章Q04問1

export function firstDefined() {}
