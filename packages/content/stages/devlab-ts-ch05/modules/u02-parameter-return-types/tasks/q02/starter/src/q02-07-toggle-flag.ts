// 問7 指定された設定のオンとオフを切り替える
// 次の関数を書く。引数に型注釈を付け、戻り値の型は void と明記する。
//
// toggleFlag
//   引数: flags（{ [key: string]: boolean }）※ 設定名とオン・オフの値
//   引数: key（string）※ 切り替える設定名
//   戻り値: void
//     key がある → flags そのものの該当する値を反転する
//     key がない → flags そのものに key を true で追加する
//   条件: ほかの設定は変えない
//   例:
//     const flags: { [key: string]: boolean } = { dark: true };
//     toggleFlag(flags, "dark");
//     toggleFlag(flags, "beta");
//     flags → { dark: false, beta: true }
//
// 復習 問4、問6、02章Q08問6

export function toggleFlag() {}
