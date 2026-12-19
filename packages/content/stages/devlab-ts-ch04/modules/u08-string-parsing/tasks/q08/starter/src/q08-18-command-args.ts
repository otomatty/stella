// 問18 最初の単語より後ろの単語を、配列で返す（空白がいくつ続いてもよい）
//     例: commandArgs("add  1   2") → ["1", "2"]
// 引数と戻り値に型注釈を付けます。
// 文字列を split で区切ります。
//
// 追加する関数も同じファイルから export します。
// numericArgs(line: string): number[] | null
// commandArgs による引数がちょうど2つで、両方とも有限の数にできれば数値の配列にします。ほかは null。
// 命令の種類は問いません。
// 例　numericArgs(" add   -2  0.5") → [-2,0.5]
//
// 最後に追加する関数も同じファイルから export します。
// validPairs(lines: readonly unknown[]): [number, number][]
// typeof で文字列に絞ります。数値、配列、null などは文字列に変換せずに読み飛ばします。
// numericArgs で読み取れた行の2数をタプルにし、入力順に並べます。両方が0でも残してください。
// 例　validPairs(["x 0 0","x ?","v 2 -1"]) → [[0,0],[2,-1]]
//
// 復習　問2、問12、問15、04章Q03問1、04章Q05問3、04章Q06問20

export function commandArgs() {}
