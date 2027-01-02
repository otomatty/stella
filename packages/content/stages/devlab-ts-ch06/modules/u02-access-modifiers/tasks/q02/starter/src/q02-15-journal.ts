// 問15 記録した行を守りながら、言葉を含む行を探す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Journal
//   フィールド: private 行の配列（string[]）※ 始めは []。名前は自由
//
// メソッド write
//   引数: line（string）
//   戻り値: void
//     line を記録の末尾に足す
//
// メソッド lines
//   引数: なし
//   戻り値: string[]
//     記録順の行の配列のコピー。書き換えても記録は変わらない
//   例:
//     const j = new Journal();
//     j.write("a");
//     j.lines() → ["a"]
//
// メソッド search
//   引数: word（string）※ 探す文字列
//   引数: limit?（number）※ 最大件数。0以上の整数。省略すると全件
//   戻り値: string[]
//     word を含む行の先頭から最大 limit 件のコピー。limit が 0 なら []
//     返した配列を書き換えても、記録は変わらない
//   条件: 検索しても元の記録は変えない
//   例:
//     const j = new Journal();
//     j.write("a");
//     j.write("bc");
//     j.write("ba");
//     j.search("a", 1) → ["a"]
//     j.search("a").pop();
//     j.search("a") → ["a", "ba"]
//
// 復習 問5、問12、問13、05章Q07問4、06章Q01問15

export class Journal {}
