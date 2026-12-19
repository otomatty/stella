// 問16 Character(hp) の damage(n) は hp を n 減らす（0 より小さくしない。何も返さない）。
// hp は外から読める。Character を継承した Warrior の damage(n) は、半分（切り捨て）しか減らない
//     例: new Warrior(100) に damage(30) → hp は 85
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// ここに Character と Warrior を書く
//
// 追加する関数も同じファイルから export します。
// battle(group: readonly Character[], ...hits: number[]): number[][]
// 攻撃のたびに全員に damage を1回ずつ適用し、その直後の各自の hp を配列にして残します。
// 攻撃のたびに新しい配列を作ります。
//
// 復習　問3、問12、問15、06章Q01問19、06章Q02問19、06章Q03問15
