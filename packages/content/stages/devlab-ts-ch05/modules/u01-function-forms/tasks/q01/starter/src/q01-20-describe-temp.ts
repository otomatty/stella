// 問20 【アロー関数】気温が 25 以上なら "夏日"、それ未満は "普通" を返す（{ } と return を使って書く）
//     例: describeTemp(30) → "夏日"
// 引数と戻り値には型注釈を付けてください。
// 用意されたアロー関数の形のまま、引数・型・中身を書き足してください。
//
// 追加する関数も同じファイルから export します。
// fromFahrenheit(f: number): number
// 関数宣言で作ります。華氏を (f − 32) × 5 ÷ 9 で摂氏に直し、小数第1位まで四捨五入します。
// 例 fromFahrenheit(100) → 37.8
// さらに、関数式で次の関数を定義し、export します。引数と戻り値に型注釈を付けてください。
// weather(reading: { unit: "C" | "F"; value: number }): string
// 華氏なら fromFahrenheit、摂氏は入力値を使い、describeTemp で分類します。摂氏の表示は小数第1位までです。
// 例 weather({unit:"F",value:77}) → "25.0℃（夏日）"
//
// 復習 問11、問12、問19、01章Q04問20、03章Q04問20、04章Q01問6

export const describeTemp = () => {};
