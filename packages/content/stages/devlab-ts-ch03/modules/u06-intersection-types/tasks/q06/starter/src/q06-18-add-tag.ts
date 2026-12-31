// 問18 既存のタグを残しながら新しいタグを足す
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
// Named 型は定義済み。
//
// 1. 型 Tagged
//   名前と、文字列のタグの配列を持つオブジェクト
//   条件: type で Named & { tags: string[] } に名前を付ける
//
// 2. addTag
//   引数: x（Tagged）
//   引数: tag（string）
//   戻り値: Tagged
//     name → x の名前
//     tags → x のタグの末尾に tag を足した配列
//   条件: x と元の tags は変更せず、新しいオブジェクトと配列を作る
//   例: addTag({ name: "メモ", tags: ["a"] }, "b") → { name: "メモ", tags: ["a", "b"] }
//
// 3. tagAll
//   引数: x（Tagged）※ x.tags に重複はない
//   引数: extras（readonly string[]）※ 追加するタグの候補
//   戻り値: Tagged
//     name → x の名前
//     tags → x のタグの末尾に、条件に合うタグを入力順で足した配列
//   条件:
//     - 候補の前後の空白を除く
//     - 空文字、既存のタグ、すでに追加したタグは飛ばす
//     - タグを足すときは addTag を使う
//     - 追加がなくてもオブジェクトと tags は新しく作る
//     - x と元の tags は変更しない
//   例: tagAll({ name: "A", tags: ["文"] }, [" 文 ", "理", "理", " "]) → { name: "A", tags: ["文", "理"] }
//   （図は Web の問題ページにあります）
//
// 復習 問3、問11、問17、02章Q05問14、03章Q01問18

export type Named = { name: string };

// ここから下に書く
