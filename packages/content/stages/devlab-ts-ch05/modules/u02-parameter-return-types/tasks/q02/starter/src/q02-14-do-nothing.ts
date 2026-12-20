// 問14 引数を受け取らず、何もしない関数（中身は空でよいが、
// 書き方の検査の no-empty-function に引っかからないよう、中にコメントを1行書く）
//     例: doNothing() → undefined
// 戻り値の型は void と明記してください。
//
// 追加する関数も同じファイルから export します。
// recordIfNew(log: string[], text: string): boolean
// 前後の空白を除いた文字が空か、直前と同じなら doNothing を呼んで false。ほかは末尾に記録して true。
// 戻り値のない関数と、変更を真偽値で返す関数の違いを確認しましょう。
// 例 recordIfNew([]," ") → false
//
// 復習 問1、問9、問13、05章Q01問10

export function doNothing() {}
