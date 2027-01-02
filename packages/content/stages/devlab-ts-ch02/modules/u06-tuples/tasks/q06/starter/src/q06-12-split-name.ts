// 問12 姓と名を分け、両方そろっているか調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. splitName
//   引数: fullName（string）※ 半角スペースは多くても1つ
//   戻り値: [string, string]
//     半角スペースがある → [スペースの前（姓）, スペースの後ろ（名）]
//     半角スペースがない → [fullName, ""]（空なら ["", ""]）
//   例: splitName("山田 太郎") → ["山田", "太郎"]
//   例: splitName("山田") → ["山田", ""]
//
// 2. nameParts
//   引数: fullName（string）
//   戻り値: [string, string, boolean]
//     名、姓、両方がそろっているかの順に並べたタプル
//     3番目は名と姓がどちらも空でなければ true、片方でも空なら false
//   条件:
//     - fullName の前後の空白を除く
//     - 姓と名の区切りは半角スペース1つ。分けるときは splitName を使う
//   例: nameParts(" 森 海 ") → ["海", "森", true]
//   例: nameParts("   ") → ["", "", false]
//
// 復習 問1、問2、問9、01章Q05問9、02章Q01問12

export function splitName() {}
