// 問13 name プロパティが文字列ならそれを、そうでなければ "不明" を返す
//     例: nameOrUnknown({ name: "山田", age: 30 }) → "山田"
// 引数と戻り値に型注釈を付けます。
// プロパティの有無は in で確かめます。
//
// 追加する関数も同じファイルから export します。
// names(values: readonly unknown[]): string[]
// nameOrUnknown の結果から「不明」と空欄を除きます。前後の空白を除いて重複を1つにまとめ、
// 最初の順で返します。名前が文字どおり「不明」の場合も省きます。
// 例 names([null,{name:" 山 "},{name:""},{name:"山"},{name:"川"}]) → ["山","川"]
//
// 復習 問5、問9、問12、02章Q05問14、04章Q03問19

export function nameOrUnknown() {}
