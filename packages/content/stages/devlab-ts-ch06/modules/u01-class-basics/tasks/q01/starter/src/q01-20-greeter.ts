// 問20 Greeter(greeting)。greet(name) で「greeting、◯◯さん」を返す
//     例: new Greeter("おはよう").greet("山田") → "おはよう、山田さん"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
// フィールドは public（修飾子なし）でかまいません。
// send(accept: (name: string) => boolean, ...names: string[]): string[] は名前の前後の空白を除き、
//   空欄と送信済みの名前を飛ばします。残った名前を順に判定し、承認した人だけに greet で挨拶します。
//   拒否した名前は再度判定でき、送信履歴はインスタンスごとに保持します。
// recipients(): string[] は送信先を順にコピーして返します。reset(): void は送信履歴を消し、
//   greeting を作成時の値に戻します。greet だけでは履歴を変えません。
//
// 復習 問15、問16、問19、05章Q04問16、05章Q05問18、05章Q07問4、05章Q08問12

export class Greeter {}
