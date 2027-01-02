// 問14 測定値に単位を付け、距離は長さに応じて単位を選ぶ
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. measureText
//   引数: measure（{ value: number; unit: string }）※ 測定値と単位
//   戻り値: string
//     値と単位を間に空白を入れずにつないだ "25℃" の形
//   補足: 型に type で名前を付けてもよい
//   例: measureText({ value: 25, unit: "℃" }) → "25℃"
//   例: measureText({ value: 1.5, unit: "kg" }) → "1.5kg"
//
// 2. distanceText
//   引数: meters（number）※ メートルで表した距離。0以上
//   戻り値: string
//     1000m未満 → "999m" の形
//     1000m以上 → キロメートルに直した "1.3km" の形
//   条件:
//     - 丸める前の距離で単位を決める
//     - どちらの単位でも、小数第1位まで四捨五入する
//     - 丸めた値と単位を measureText に渡す
//     - 末尾に ".0" は付けない
//   例: distanceText(1250) → "1.3km"
//   例: distanceText(1000) → "1km"
//   （図は Web の問題ページにあります）
//
// 復習 問4、問7、問9、01章Q04問1、01章Q04問16

export function measureText() {}
