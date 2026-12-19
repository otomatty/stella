// 問12 undefined でない最初の値を返す。なければ undefined
//     例: firstDefined(undefined, "a", "b") → "a"
// 引数と戻り値には型注釈を付けてください。
// 個数が決まっていない引数は、...numbers: number[] のような残余引数で受け取ってください。
//
// 追加する関数も同じファイルから export します。
// nameFrom(fallback: string, ...names: (string | undefined)[]): string
// 値を前後の空白を除いた状態にし、空になった名前は undefined に変えて firstDefined に渡します。
// 選択肢がなければ fallback です。
// 例　nameFrom("匿名",undefined," "," 海 ","星") → "海"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習　問5、問8、問9、05章Q03問1、05章Q04問1

export function firstDefined() {}
