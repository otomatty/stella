// 問11 "@" の位置を調べ、メールアドレスの名前部分を取り出す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. atPosition
//   引数: email（string）
//   戻り値: number
//     "@" がある → 最初の "@" の位置（0から数える）
//     "@" がない → -1（空の文字列も含む）
//   補足: indexOf が使える
//   例: atPosition("taro@example.com") → 4
//   例: atPosition("@a@b") → 0
//   （図は Web の問題ページにあります）
//
// 2. mailUser
//   引数: email（string）
//   戻り値: string
//     "@" が1つで両側に文字がある → 左側を小文字にした文字列
//     それ以外 → ""
//   条件:
//     - email の前後の空白を除いた文字列で判定する
//     - "@" の位置は atPosition で探す
//   例: mailUser(" Dev@abc.jp ") → "dev"
//   例: mailUser("a@b@c") → ""
//
// 復習 問3、問9、問10、01章Q02問10

export function atPosition() {}
