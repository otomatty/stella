// 問10 点数か「欠席」を表示用の文字列にする
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Score
//   数値、または "欠席"
//
// 2. scoreText
//   引数: score（Score）
//   戻り値: string
//     score が数値 → "80点" の形
//     score が "欠席" → そのまま
//   条件: "欠席" と === で比べて場合を分ける
//   例: scoreText(80) → "80点"
//
// 3. scoreLine
//   引数: row（{ name: string; score: Score }）
//   戻り値: string
//     名前と scoreText の結果を "：" でつないだ文字列
//   条件: 名前の前後の空白を除く
//   例: scoreLine({ name: " 空 ", score: 0 }) → "空：0点"
//
// 復習 問6、問7、01章Q07問6、02章Q01問12

// ここから下に書く
