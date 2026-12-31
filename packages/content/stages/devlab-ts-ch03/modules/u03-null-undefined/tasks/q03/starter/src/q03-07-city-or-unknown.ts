// 問7 住所から都市名を取り出す（なければ「不明」）
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// cityOrUnknown
//   引数: user（{ address?: { city: string } }）
//   戻り値: string
//     address がある → city（空文字もそのまま）
//     address がない → "不明"
//   条件: ?. と ?? を使う
//   例: cityOrUnknown({ address: { city: "" } }) → ""
//
// 復習 問4、問6、02章Q02問13

export function cityOrUnknown() {}
