// 問13 型 Width（数値か "auto"）を定義して export し、widthCss(width: Width) を書く。
// 数値なら「100px」、"auto" ならそのまま
//     例: widthCss(100) → "100px"
// 引数と戻り値に型注釈を付ける。
// 文字列のリテラル値と === で比較し、場合を分ける。
//
// 追加する関数も同じファイルから export します。
// layoutWidth(value: { width?: Width; max: number }): string
// 幅の指定がなければ "auto" とします。数値なら0〜max に収め、widthCss を使って表示します。max は0以上です。
// 例 layoutWidth({max:120,width:130}) → "120px"
//
// 復習 問3、問8、問10、01章Q04問9、02章Q02問6
// ここに型 Width と関数 widthCss を書く
