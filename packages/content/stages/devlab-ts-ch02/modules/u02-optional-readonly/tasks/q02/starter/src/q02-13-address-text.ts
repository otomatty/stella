// 問13 住所を文字列にし、宛名を付ける
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. addressText
//   引数: address（{ city: string; building?: string }）
//   戻り値: string
//     building が文字列 → city と building を半角スペース1つでつないだ文字列
//     building が undefined → city
//   条件: undefined と比較して調べる
//   例: addressText({ city: "渋谷区", building: "渋谷ビル" }) → "渋谷区 渋谷ビル"
//   例: addressText({ city: "新宿区", building: "" }) → "新宿区 "
//
// 2. deliveryLabel
//   引数: address（{ city: string; building?: string }）
//   引数: contact?（string）※ 宛名
//   戻り値: string
//     宛名、"宛 "、addressText の結果をつないだ文字列
//   条件:
//     - 宛名の前後の空白を除く
//     - 宛名が省略されたか、空になったら "ご担当者" を使う
//   例: deliveryLabel({ city: "京都", building: "A棟" }, " 空 ") → "空宛 京都 A棟"
//   例: deliveryLabel({ city: "大阪" }, " ") → "ご担当者宛 大阪"
//   （図は Web の問題ページにあります）
//
// 復習 問3、問9、問10、01章Q05問9、02章Q01問12

export function addressText() {}
