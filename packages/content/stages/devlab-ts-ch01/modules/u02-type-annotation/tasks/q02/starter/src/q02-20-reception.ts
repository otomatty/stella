// 問20 運転体験会の受付と料金を表示する
// 次の関数を function で宣言する。
// 引数と戻り値に型注釈を付ける。
//
// reception
//   引数: name（string）※ 名前
//   引数: age（number）※ 年齢
//   引数: licensed（boolean）※ 免許を持っていれば true
//   引数: member（boolean）※ 会員なら true
//   戻り値: string
//     対象外 → "山田さん（対象外）" の形
//     対象で member が true → "山田さん（1,250円）" の形
//     対象で member が false → "山田さん（2,500円）" の形
//   条件:
//     - 対象は18歳以上70歳以下で、免許を持つ人
//     - 参加費は通常2,500円、会員は半額
//     - 金額は右から3桁ごとに半角カンマで区切る
//   例: reception("山田", 18, true, true) → "山田さん（1,250円）"
//   例: reception("B", 17, true, false) → "Bさん（対象外）"
//   例: reception("A", 70, true, false) → "Aさん（2,500円）"
//   （図は Web の問題ページにあります）
//
// 復習 問9、問12、問16、問19、01章Q01問15

export function reception() {}
