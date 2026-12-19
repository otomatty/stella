// 問14 測定値 { value, unit } を、値と単位をつないだ文字列にする
//     例: measureText({ value: 25, unit: "℃" }) → "25℃"
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
//
// 追加する関数も同じファイルから export します。
// distanceText(meters: number): string
// 0以上の距離を受け取り、1000m未満なら m、以上なら km に変換して小数第1位まで四捨五入します。
// 値と単位を組にし、measureText で表示します。末尾の .0 は不要です。
// 例　distanceText(1250) → "1.3km"
//
// 復習　問4、問7、問9、01章Q04問1、01章Q04問16

export function measureText() {}
