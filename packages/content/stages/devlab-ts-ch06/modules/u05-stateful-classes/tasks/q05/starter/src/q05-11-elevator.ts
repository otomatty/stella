// 問11 Elevator(floors)。最初は1階。
// goTo(floor) で移動する（1〜floors の外なら "その階はありません" の Error。何も返さない）。
// current() で今の階、history() で止まった階の配列（最初の1階を含む）を返す
//     例: new Elevator(5) で goTo(3) → history() は [1, 3]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中の配列のコピーを返してください。
// visit(stops: readonly number[], reject: (n: number) => void): number は各階を goTo で訪ね、
//   存在しない階だけ reject に渡して続け、最後の階を返します。history はコピーにします。
//
// 復習　問3、問4、問9、06章Q02問17、06章Q04問17

export class Elevator {}
