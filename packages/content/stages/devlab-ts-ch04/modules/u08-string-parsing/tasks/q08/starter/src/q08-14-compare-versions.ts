// 問14 バージョンを比べて最新の版を選ぶ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. compareVersions
//   引数: a（string）※ 半角数字が1桁以上ある項目を "." で3つつないだ版
//   引数: b（string）※ a と同じ形式の版
//   戻り値: -1 | 0 | 1
//     a が古い → -1
//     同じ版 → 0
//     a が新しい → 1
//   条件:
//     - split で区切り、Number で各項目を変換する
//     - 左の項目から数値として比べ、最初に異なる項目で新しさを決める
//   例: compareVersions("1.9.0", "1.10.0") → -1
//   例: compareVersions("01.2.3", "1.2.3") → 0
//
// 2. latestVersion
//   引数: versions（readonly string[]）※ 半角数字1桁以上の項目を "." で3つつないだ版の一覧
//   戻り値: string | undefined
//     空の配列 → undefined
//     それ以外 → 最新の版の元の表記
//   条件:
//     - compareVersions で比べ、同じ版なら先に現れた表記を残す
//     - 入力の配列を変えない
//   例: latestVersion(["02.0.0", "2.0.0"]) → "02.0.0"
//
// 復習 問5、問13、04章Q01問11、04章Q03問4

export function compareVersions() {}
