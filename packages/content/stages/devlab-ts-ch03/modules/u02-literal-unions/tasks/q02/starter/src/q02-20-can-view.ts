// 問20 型 Visibility（"public" か "private"）を定義して export し、canView(visibility: Visibility,
// isOwner: boolean) を書く。public なら誰でも、private なら持ち主だけ true
//     例: canView("private", false) → false
// 引数と戻り値に型注釈を付ける。
// type と | を使い、リテラル型のユニオンを定義する。
//
// 追加する関数も同じファイルから export します。
// visibleTitles(posts: readonly { title: string; visibility: Visibility; owner: number | string }[],
//   viewer: number | string): string[]
// 投稿者と閲覧者のIDは文字列にして比較します。
// canView で閲覧できる投稿を選んでから題名の前後の空白を取り、
// 空欄と重複を除いて最初に見えた順に返します。大小は区別します。
// 例 visibleTitles([{title:"月",visibility:"private",owner:1},{title:"星",visibility:"public",owner:2},
//   {title:" 月 ",visibility:"private",owner:"7"}],7) → ["星","月"]
//
// 復習 問3、問13、問19、02章Q04問7、02章Q05問14、03章Q01問18
// ここに型 Visibility と関数 canView を書く
