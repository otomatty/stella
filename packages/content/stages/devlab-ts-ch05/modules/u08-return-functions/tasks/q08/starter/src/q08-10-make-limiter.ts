// 問10 max 回目までは true、それより後は false を返す関数を返す
//     例: const allow = makeLimiter(2); allow() → true、allow() → true、allow() → false
// 引数には型注釈を付け、戻り値の型は (x: number) => number のように書いてください。
// 外側の関数に状態を持たせ、返す関数から読み書きしてください。
//
// 追加する関数も同じファイルから export します。
// limitedId(prefix: string, max: number): () => string | undefined
// makeLimiter を使い、max 回まで「接頭辞-1」「接頭辞-2」…を発行し、
// それ以降は undefined を返す関数にします。max は0以上の整数です。
//
// 復習 問8、問9、05章Q04問7、05章Q07問19

export function makeLimiter() {}
