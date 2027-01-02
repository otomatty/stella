// 問11 元の配列を残して新しい記録から取り出す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. reversed
//   引数: items（readonly string[]）
//   戻り値: string[]
//     最後の要素から逆順に並べた新しい配列
//   条件:
//     - [...配列] でコピーしてから reverse で逆順にする
//     - 元の配列を変えない
//     - 重複は残す
//   例: reversed(["a", "b", "c"]) → ["c", "b", "a"]
//
// 2. recent
//   引数: items（readonly string[]）※ 古い順に並んだ記録
//   引数: limit（number）※ 取り出す件数の上限。0以上の整数
//   戻り値: string[]
//     limit が0か items が空 → []
//     limit が要素数以上 → 全件を新しい順に並べた配列
//     それ以外 → 末尾の limit 件を新しい順に並べた配列
//   条件:
//     - reversed を使う
//     - 元の配列を変えない
//     - 重複した記録はそのまま残す
//   例: recent(["a", "b", "c"], 2) → ["c", "b"]
//   例: recent(["a", "b"], 0) → []
//
// 復習 問3、問4、問9、02章Q04問4

export function reversed() {}
