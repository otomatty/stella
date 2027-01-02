// 問11 摂氏と華氏を切り替えて温度を表示する
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Thermometer
//   コンストラクタの引数: celsius（number）※ 摂氏。フィールド celsius に入れる
//
// メソッド toFahrenheit
//   引数: なし
//   戻り値: number
//     華氏（摂氏 × 9 ÷ 5 + 32）
//   例: new Thermometer(100).toFahrenheit() → 212
//
// メソッド label
//   引数: unit（"C" | "F"）※ 省略すると "C"
//   戻り値: string
//     unit が "C" または省略 → 摂氏に ℃ を付けた "0℃" の形
//     unit が "F" → 華氏に ℉ を付けた "32℉" の形
//   条件: 華氏は toFahrenheit() で求める
//   例: new Thermometer(0).label() → "0℃"
//   例: new Thermometer(0).label("F") → "32℉"
//
// 復習 問3、問6、問7、03章Q02問2、05章Q04問16

export class Thermometer {}
