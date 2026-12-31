// 問11 コインを裏返し、最後に出ている面を求める
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Coin
//   "表" か "裏" のどちらか
//   条件: type と | でリテラル型のユニオンを定義する
//
// 2. flipCoin
//   引数: coin（Coin）
//   戻り値: Coin
//     coin が "表" → "裏"
//     coin が "裏" → "表"
//   例: flipCoin("表") → "裏"
//
// 3. playCoin
//   引数: coin（Coin）※ 最初の面
//   引数: turns（readonly boolean[]）※ 各回で裏返すかどうか
//   戻り値: Coin
//     全回を終えた時点の面。turns が空なら最初の面
//   条件:
//     - true の回は flipCoin で裏返し、false の回はそのまま
//     - turns は変更しない
//   例: playCoin("裏", Object.freeze([false, true])) → "表"
//   例: playCoin("裏", []) → "裏"
//
// 復習 問1、問3、問9、01章Q07問1、02章Q04問1

// ここから下に書く
