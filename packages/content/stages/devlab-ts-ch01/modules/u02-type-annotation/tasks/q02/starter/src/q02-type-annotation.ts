// 問題
// 関数を3つ書く。すべて function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. formatPrice
//   引数: price（number）※ 金額
//   引数: unit（string）※ 単位
//   戻り値: string
//     金額を右から3桁ごとにカンマで区切り、単位を後ろに付けた文字列
//   条件: 3桁以下の金額はカンマなし
//   補足: 数値の toLocaleString("ja-JP") が使える
//   例: formatPrice(1200, "円") → "1,200円"
//   例: formatPrice(500, "ドル") → "500ドル"
//
// 2. describeMember
//   引数: name（string）※ 名前
//   引数: age（number）※ 年齢
//   引数: isLeader（boolean）※ リーダーなら true
//   戻り値: string
//     isLeader が true → "佐藤（28歳・リーダー）" の形
//     isLeader が false → "鈴木（31歳）" の形
//   例: describeMember("佐藤", 28, true) → "佐藤（28歳・リーダー）"
//   例: describeMember("鈴木", 31, false) → "鈴木（31歳）"
//
// 3. memberReceipt
//   引数: name（string）※ 名前
//   引数: age（number）※ 年齢
//   引数: isLeader（boolean）※ リーダーなら true
//   引数: price（number）※ 割引前の参加費（円）
//   戻り値: string
//     会員紹介と参加費を " / " でつないだ文字列
//   条件:
//     - リーダーは500円引き、それ以外は割引なし
//     - 参加費が0円未満になる場合は0円
//     - 会員紹介は describeMember、円の金額は formatPrice で表示する
//   例: memberReceipt("佐藤", 28, true, 2500) → "佐藤（28歳・リーダー） / 2,000円"
//   例: memberReceipt("甲", 40, true, 300) → "甲（40歳・リーダー） / 0円"
//
// 復習 問12、問15、問20、01章Q01問15

export function formatPrice() {}

export function describeMember() {}
