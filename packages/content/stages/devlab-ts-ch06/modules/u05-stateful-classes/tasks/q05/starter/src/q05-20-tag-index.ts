// 問20 TagIndex。tag(item, label) で item にタグを付ける（同じタグは1回だけ。何も返さない）。
// itemsWith(label) でそのタグの付いた item を、付けた順に返す。tagsOf(item) でその item のタグを返す
//     例: tag("記事1", "TS")、tag("記事2", "TS") → itemsWith("TS") は ["記事1", "記事2"]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中で持つ配列を返すときは、コピーを返してください。
// untag(item: string, label: string): void は指定の組だけを外し、なければ何もしません。
//   find(required: readonly string[], excluded: readonly string[]): { item: string;
//   labels: string[] }[] は必須タグがすべてあり、除外タグが1つもない項目を返します。
//   残っている組の中で項目が最初に現れる順で、各項目は1件。labels は付けた順のコピーです。
//   タグがなくなった項目は結果から外します。
//
// 復習　問14、問15、問18、06章Q01問16、06章Q02問12、06章Q03問12、06章Q04問19

export class TagIndex {}
