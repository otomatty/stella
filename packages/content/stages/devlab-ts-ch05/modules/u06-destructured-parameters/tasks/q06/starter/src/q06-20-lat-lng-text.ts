// 問20 地名と座標を表示用の行にする
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. latLngText
//   引数: [lat, lng]（[number, number]）※ 緯度と経度
//   戻り値: string
//     緯度、経度の順に ", " でつないだ文字列
//   条件: 引数の位置で分割代入する
//   例: latLngText([35.68, 139.76]) → "35.68, 139.76"
//
// 2. locationLines
//   引数: { prefix, separator }（{ prefix?: string; separator?: string }）※ prefix は省略すると ""、separator は省略すると ": "
//   引数: ...points（[string, number, number][]）※ 地名、緯度、経度の組。座標の値は有限
//   戻り値: string[]
//     有効な地点を渡された順に並べた配列。各行は "#山/0, 2" の形
//     有効な地点がない（地点が0件の場合も含む） → []
//   条件:
//     - 設定は引数の位置で分割代入し、省略時の値もそこに書く
//     - 地名の前後の空白を除き、空になった地点は省く
//     - 緯度が −90〜90 の範囲外か、経度が −180〜180 の範囲外なら省く。両端は含む
//     - prefix、地名、separator、latLngText の結果の順につなぐ
//     - separator に空文字を渡せば、区切りを入れない
//   例: locationLines({}, [" 岬 ", 90, -180], ["海", 91, 1]) → ["岬: 90, -180"]
//   例: locationLines({ separator: "" }, ["A", 0, 0]) → ["A0, 0"]
//
// 復習 問16、問18、問19、05章Q01問17、05章Q03問14、05章Q04問8、05章Q05問18

export function latLngText() {}
