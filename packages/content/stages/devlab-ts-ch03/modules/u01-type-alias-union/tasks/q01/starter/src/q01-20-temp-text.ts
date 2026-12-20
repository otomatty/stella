// 問20 型 Temperature（数値か "不明"）を定義して export し、tempText(temp: Temperature) を書く。
// 数値なら「25℃」、"不明" ならそのまま
//     例: tempText(25) → "25℃"
// 引数と戻り値に型注釈を付ける。
// 文字列のリテラル値と === で比較し、場合を分ける。
//
// 追加する関数も同じファイルから export します。
// temperatureRange(values: readonly Temperature[]): { count: number; mean: string; range: [number,
//   number] | "不明" }
// 「不明」を除いた値の個数、平均、[最低, 最高] を返します。数値は有限とします。
// 平均は小数第1位まで四捨五入して tempText に渡します。数値が1件もなければ平均と範囲は「不明」です。
// 例 temperatureRange([-1,0,"不明",5]) → {count:3,mean:"1.3℃",range:[-1,5]}
//
// 復習 問16、問17、問19、01章Q04問1、02章Q04問14、02章Q06問13
// ここに型 Temperature と関数 tempText を書く
