// 問20 文字列を受け取り「<tag>文字列</tag>」を返す関数を返す
//     例: makeTagger("b")("太字") → "<b>太字</b>"
// 引数には型注釈を付け、戻り値の型は (x: number) => number のように書いてください。
//
// 追加する関数も同じファイルから export します。
// makeFeed({ tag, limit=3 }: { tag:string; limit?:number },
//   format: (text: string) => string): (...texts: string[]) => string[]
// 作成時に makeTagger を使います。呼び出しごとに前後の空白を除き、
// 空欄以外を順に format で1回変換してタグを付け、履歴に追加します。
// 最新の limit 件（0以上の整数）だけを古い順で保持します。毎回一覧のコピーを返し、引数なしなら参照のみです。
//
// 復習　問10、問11、問19、05章Q02問9、05章Q05問18、05章Q06問5、05章Q07問11

export function makeTagger() {}
