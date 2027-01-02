// 問1 メモを保存し、番号で読み出す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス NoteBook
//   条件: メモは private のフィールドに持つ（名前は自由）
//
// メソッド add
//   引数: text（string）
//   戻り値: number
//     足したメモの番号。1から順に付ける
//   条件: 空文字もメモとして受け付ける
//
// メソッド get
//   引数: id（number）※ 1から数えたメモの番号
//   戻り値: string | undefined
//     id のメモ。該当する番号がなければ undefined
//
// メソッド count
//   引数: なし
//   戻り値: number
//     メモの件数。まだメモがなければ 0
//   例:
//     const book = new NoteBook();
//     book.add("買い物") → 1
//     book.get(0) → undefined
//     book.get(1) → "買い物"
//     book.count() → 1

export class NoteBook {}
