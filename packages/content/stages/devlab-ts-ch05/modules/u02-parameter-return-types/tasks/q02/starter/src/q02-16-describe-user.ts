// 問16 名前と年齢を表示し、受付の条件を満たす人を記録する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. describeUser
//   引数: user（{ name: string; age: number }）
//   戻り値: string
//     名前と年齢を並べた "山田（30歳）" の形
//   例: describeUser({ name: "山田", age: 30 }) → "山田（30歳）"
//
// 2. receiveUser
//   引数: log（string[]）※ 記録済みの行
//   引数: user（{ name: string; age: number }）
//   戻り値: boolean
//     名前が空か、18歳未満 → log を変えずに false
//     それ以外 → log の配列そのものの末尾に1行足して true
//   条件:
//     - 前後の空白を除いた名前で判定し、記録には describeUser を使う
//     - 元の user は変えない
//   例:
//     const log = ["先"];
//     receiveUser(log, { name: "A", age: 17 }) → false
//     receiveUser(log, { name: " 山 ", age: 18 }) → true
//     log → ["先", "山（18歳）"]
//
// 復習 問9、問14、問15、02章Q01問6、05章Q01問17

export function describeUser() {}
