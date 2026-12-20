// 問14 "1.2.3" の形の2つのバージョンを比べ、a が古ければ -1、同じなら 0、新しければ 1 を返す（数値として比べる）
//     例: compareVersions("1.9.0", "1.10.0") → -1
// 引数と戻り値に型注釈を付けます。
// 文字列を split で区切ります。
// 取り出した数値の文字列は Number で変換します。
//
// 追加する関数も同じファイルから export します。
// latestVersion(versions: readonly string[]): string | undefined
// 入力は問13の規則に合う版の一覧です。compareVersions を使って最新の版を返します。
// 同じ版なら先に現れた表記を残し、空なら undefined です。
// 例 latestVersion(["1.9.8","1.10.0","1.2.99"]) → "1.10.0"
//
// 復習 問5、問13、04章Q01問11、04章Q03問4

export function compareVersions() {}
