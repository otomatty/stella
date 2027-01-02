// 問15 名前からあいさつを作って記録する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. greetAll
//   引数: names（readonly string[]）
//   戻り値: string[]
//     各名前に "さん、こんにちは" を付けた新しい配列。入力が空なら []
//   条件: names は変えず、入力順と重複を保つ
//   例: greetAll(["A", "A"]) → ["Aさん、こんにちは", "Aさん、こんにちは"]
//
// 2. appendGreetings
//   引数: names（readonly string[]）
//   引数: lines（string[]）※ 記録済みの行
//   戻り値: void
//     lines の配列そのものの末尾に、あいさつを入力順に足す
//   条件:
//     - 戻り値の型を void と明記する
//     - 各名前の前後の空白を除き、空になったものだけを飛ばす
//     - 残った名前を greetAll に渡す。names は変えない
//     - 名前が残らなければ、既存の行をそのまま残す
//   例:
//     const lines = ["開始"];
//     appendGreetings([" A ", "  ", "A"], lines);
//     lines → ["開始", "Aさん、こんにちは", "Aさん、こんにちは"]
//
// 復習 問1、問5、問6、02章Q05問1、05章Q01問17

export function greetAll() {}
