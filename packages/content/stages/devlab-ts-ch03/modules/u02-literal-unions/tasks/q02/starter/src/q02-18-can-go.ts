// 問18 型 Signal（"red"、"yellow"、"green"）を定義して export し、canGo(signal: Signal) を書く。green なら true
//     例: canGo("green") → true
// 引数と戻り値に型注釈を付ける。
// type と | を使い、リテラル型のユニオンを定義する。
//
// 追加する関数も同じファイルから export します。
// travel(signals: readonly Signal[], target: number): "到着" | "停止" | "移動中"
// 経路の先頭から canGo が true の間だけ1歩ずつ進みます。目標の歩数に到達したらそれ以降は見ません。
// 到着前に進めなければ停止、進めたまま信号が尽きれば移動中です。目標は0以上の整数です。
// 例 travel(["green","red"],1) → "到着"
//
// 復習 問1、問9、問17、02章Q04問1、03章Q01問17
// ここに型 Signal と関数 canGo を書く
