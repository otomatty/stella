// 問14 型 Limit（数値か "無制限"）を定義して export し、isWithinLimit(value: number,
// limit: Limit) を書く。"無制限" なら常に true、数値なら value が limit 以下で true
//     例: isWithinLimit(5, 3) → false
// 引数と戻り値に型注釈を付ける。
// 文字列のリテラル値と === で比較し、場合を分ける。
//
// 追加する関数も同じファイルから export します。
// withinCount(values: readonly number[], limit: Limit): number
// 0以上の数のうち、isWithinLimit を満たすものを数えます。「無制限」でも負の数は除外します。
// 例 withinCount([-1,0,1,2],1) → 2
//
// 復習 問5、問10、問13、01章Q06問18、02章Q04問7
// ここに型 Limit と関数 isWithinLimit を書く
