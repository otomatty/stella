// 問12 型 Answer（"yes"、"no"、"maybe"）を定義して export し、parseAnswer(text: string) を書く。
// 小文字にして Answer のどれかならそれを、違えば undefined を返す
//     例: parseAnswer("YES") → "yes"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、リテラル型のユニオンを定義する。
//
// 追加する関数も同じファイルから export します。
// responseCounts(texts: readonly string[]): { yes: number; invalid: number }
// 前後の空白を取って parseAnswer で解釈し、yes と読み取れなかった回答を別々に数えます。
// no と maybe はどちらにも含みません。
// 例 responseCounts([" Yes ","NO","maybe","?",""]) → {yes:1,invalid:2}
//
// 復習 問2、問6、問10、02章Q04問7、03章Q01問12
// ここに型 Answer と関数 parseAnswer を書く
