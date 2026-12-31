// 問13 表示する幅を指定された範囲に収める
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Width
//   数値、または "auto"
//
// 2. widthCss
//   引数: width（Width）
//   戻り値: string
//     width が数値 → "100px" の形（小数もそのまま使う）
//     width が "auto" → そのまま
//   条件: "auto" と === で比べて場合を分ける
//   例: widthCss(2.5) → "2.5px"
//
// 3. layoutWidth
//   引数: value（{ width?: Width; max: number }）※ max は幅の上限（0以上）
//   戻り値: string
//     width が省略されているか "auto" → "auto"
//     width が数値 → 0 から max の範囲に収めて widthCss で表示
//   例: layoutWidth({ max: 120, width: 130 }) → "120px"
//   例: layoutWidth({ max: 5, width: 0 }) → "0px"
//
// 復習 問3、問8、問10、01章Q04問9、02章Q02問6

// ここから下に書く
