// 問20 名前の頭文字から名札の文字列を作る
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. initialsOf
//   引数: first（string）※ 名
//   引数: last?（string）※ 姓
//   戻り値: string
//     last を渡した → 名と姓の頭文字を "." でつないだ "T.Y" の形
//     last を省略した → 名の頭文字だけ
//   条件: 省略は ?? か === undefined で調べる
//   例: initialsOf("Taro", "Yamada") → "T.Y"
//
// 2. issueBadge
//   引数: issued（string[]）※ 発行済みの名札
//   引数: first（string）※ 名
//   引数: last?（string）※ 姓
//   引数: id?（number）※ 番号。0以上の整数
//   戻り値: string | undefined
//     空白を除いた名が空か、同じ名札が発行済み → undefined
//     それ以外 → 新しい名札の文字列
//   条件:
//     - 名と姓の前後の空白を除く。姓が空になったら省略扱いにする
//     - initialsOf の結果を大文字にそろえる
//     - id を渡したら、0 も含めて3桁以上にゼロ埋めし、末尾に "-" と番号を付ける
//     - 重複などで発行しない場合は issued を変えない
//     - 発行するときは issued の末尾に追加する
//   例: issueBadge([], "Taro", "Yamada", 0) → "T.Y-000"
//
// 復習 問7、問10、問13、05章Q01問3、05章Q02問9

export function initialsOf() {}
