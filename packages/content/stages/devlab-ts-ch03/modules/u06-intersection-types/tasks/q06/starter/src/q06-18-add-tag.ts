// 問18 型 Tagged を Named & { tags: string[] } として定義して export し、addTag(x: Tagged,
// tag: string) を書く。tags の末尾に tag を足した、新しい Tagged を返す
//     例: addTag({ name: "メモ", tags: ["a"] }, "b") → { name: "メモ", tags: ["a", "b"] }
// 引数と戻り値に型注釈を付ける。
// type を使って、& でつないだ型に名前を付ける。
//
// 追加する関数も同じファイルから export します。
// tagAll(x: Tagged, extras: readonly string[]): Tagged
// 追加する各タグの前後の空白を取り、空欄と既存・追加済みのタグを除いて順に addTag で追加します。
// 入力には重複がないものとし、何も追加しない場合もオブジェクトと tags は新しくします。
// 例 tagAll({name:"A",tags:["文"]},[" 文 ","理","理"," "]) → {name:"A",tags:["文","理"]}
//
// 復習 問3、問11、問17、02章Q05問14、03章Q01問18

export type Named = { name: string };

// ここに型 Tagged と関数 addTag を書く
