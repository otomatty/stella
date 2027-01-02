// 問20 タグを付けたり外したりして、条件に合う項目を探す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス TagIndex
//   条件: 項目とタグの組は private のフィールドに持つ（名前は自由）
//
// メソッド tag
//   引数: item（string）※ 項目
//   引数: label（string）※ タグ
//   戻り値: void
//     item に label を付ける。同じ組は1回だけ登録する
//
// メソッド itemsWith
//   引数: label（string）
//   戻り値: string[]
//     label が付いた項目を、そのタグを付けた順に並べた新しい配列
//
// メソッド tagsOf
//   引数: item（string）
//   戻り値: string[]
//     item のタグを付けた順に並べた新しい配列。タグがなければ []
//   例:
//     const index = new TagIndex();
//     index.tag("記事1", "TS");
//     index.tag("記事2", "TS");
//     index.tag("記事1", "React");
//     index.itemsWith("TS") → ["記事1", "記事2"]
//     index.tagsOf("記事1") → ["TS", "React"]
//
// メソッド untag
//   引数: item（string）
//   引数: label（string）
//   戻り値: void
//     指定した項目とタグの組だけを外す。その組がなければ何もしない
//
// メソッド find
//   引数: required（readonly string[]）※ すべて付いている必要があるタグ
//   引数: excluded（readonly string[]）※ 1つも付いていてはいけないタグ
//   戻り値: { item: string; labels: string[] }[]
//     item → 必須タグがすべてあり、除外タグが1つもない項目
//     labels → 項目に残っているタグを、付けた順に並べた配列のコピー
//   条件:
//     - 残っている組の中で、各項目が最初に現れる順に1件ずつ返す
//     - タグがなくなった項目は除く。該当する項目がなければ []
//     - required や excluded が空なら、その配列による絞り込みはしない
//   例:
//     const index = new TagIndex();
//     index.tag("A", "赤");
//     index.tag("B", "青");
//     index.tag("A", "青");
//     index.untag("A", "赤");
//     index.find([], []) → [{ item: "B", labels: ["青"] }, { item: "A", labels: ["青"] }]
//
// 復習 問14、問15、問18、06章Q01問16、06章Q02問12、06章Q03問12、06章Q04問19

export class TagIndex {}
