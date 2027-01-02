// 問3 名前を添えてあいさつする関数を作る
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// makeGreeter
//   引数: greeting（string）※ あいさつの言葉
//   戻り値: (name: string) => string
//     greeting と名前を使い、"おはよう、山田さん" の形の文字列を返す関数
//   条件: 作った関数ごとに greeting を覚える
//   例:
//     const morning = makeGreeter("おはよう");
//     const evening = makeGreeter("こんばんは");
//     morning("山田") → "おはよう、山田さん"
//     evening("山田") → "こんばんは、山田さん"
//     morning("夏") → "おはよう、夏さん"
//
// 復習 問1、05章Q01問10

export function makeGreeter() {}
