// 問15 型 Grade（"A"、"B"、"C"、"D"）を定義して export し、gradeFrom(score: number) を書く。
// 90以上 A、70以上 B、50以上 C、それ未満 D
//     例: gradeFrom(75) → "B"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、リテラル型のユニオンを定義する。
//
// 追加する関数も同じファイルから export します。
// termGrade(scores: readonly (number | "欠席")[]): Grade | "未評価"
// 欠席を除いた点数の平均を丸めずに gradeFrom に渡します。採点対象がなければ「未評価」です。
// 例 termGrade([89,90,"欠席"]) → "B"
//
// 復習 問8、問12、問14、02章Q04問14、03章Q01問10
// ここに型 Grade と関数 gradeFrom を書く
