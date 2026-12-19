// 問19 型 FontSize（数値か "S"、"M"、"L"）を定義して export し、fontPx(size: FontSize) を書く。
// S は 12、M は 16、L は 20、数値はそのまま
//     例: fontPx("M") → 16
// 引数と戻り値に型注釈を付ける。
// 文字列のリテラル値と === で比較し、場合を分ける。
//
// 追加する関数も同じファイルから export します。
// fontLabels(sizes: readonly FontSize[], options: { zoom?: number }): string[]
// fontPx で変換してから倍率（省略は1、0も有効）を掛け、整数に四捨五入し、8〜40に収めて px を付けます。
// 例　fontLabels(["S",15,"L",50],{zoom:1.5}) → ["18px","23px","30px","40px"]
//
// 復習　問13、問14、問17、02章Q02問20、02章Q04問5
// ここに型 FontSize と関数 fontPx を書く
