// 問題
// 関数を4つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. grade
//   引数: score（number）※ 点数
//   戻り値: "秀" | "優" | "良" | "可" | "不可"
//     0〜100 の整数でない → Error を投げる（メッセージは自由）
//     90点以上 → "秀"
//     80点以上 90点未満 → "優"
//     70点以上 80点未満 → "良"
//     60点以上 70点未満 → "可"
//     60点未満 → "不可"
//   条件:
//     - if-else か三項演算子で場合を分ける
//     - 上から順に確かめる
//   例: grade(90) → "秀"
//   例: grade(80.5) → Error を投げる
//
// 2. shippingCost
//   引数: weightKg（number）※ 荷物の重さ（kg）
//   引数: region（"本州" | "北海道" | "沖縄"）※ 配送先
//   戻り値: number
//     0kg 以下 → Error を投げる（メッセージは自由）
//     0kg より重く 2kg 以下 → 基本料金800円
//     2kg より重く 5kg 以下 → 基本料金1200円
//     5kg より重い → 基本料金2000円
//   条件:
//     - if-else か三項演算子で場合を分ける
//     - 配送先が北海道か沖縄なら基本料金に500円を足す
//   例: shippingCost(1, "北海道") → 1300
//   例: shippingCost(0, "本州") → Error を投げる
//
// 3. ticketPrice
//   引数: age（number）※ 年齢
//   引数: isWeekday（boolean）※ 平日なら true
//   戻り値: number
//     6歳未満 → 基本料金0円
//     6歳以上 12歳以下 → 基本料金500円
//     65歳以上 → 基本料金800円
//     それ以外 → 基本料金1500円
//   条件:
//     - if-else か三項演算子で場合を分ける
//     - 平日は基本料金から100円引く。0円の場合はそのまま
//   例: ticketPrice(10, true) → 400
//
// 4. eventCost
//   引数: ages（readonly number[]）※ 参加者の年齢の配列
//   引数: weekday（boolean）※ 平日なら true
//   引数: score（number）※ 割引の判定に使う点数
//   引数: shipping（{ weight: number; region: "本州" | "北海道" | "沖縄" } | null）
//     weight は重さ（kg）、region は配送先。配送がなければ null
//   戻り値: number
//     点数か配送の重さが不正 → grade か shippingCost の Error をそのまま投げる（メッセージは自由）
//     それ以外 → 割引後の入場料の合計に送料を足した額
//   条件:
//     - ticketPrice で全員の入場料を求めて合計する
//     - grade が "秀" なら合計から500円引き、最低0円にする
//     - 配送がある場合だけ、割引後の合計に shippingCost の送料を足す
//   例: eventCost([5, 12, 40, 65], true, 90, { weight: 2, region: "沖縄" }) → 3300
//   例: eventCost([], false, -1, null) → Error を投げる
//
// 復習 問15、問19、問20、02章Q04問1、03章Q03問11、03章Q05問15

export function grade() {}

export function shippingCost() {}

export function ticketPrice() {}
