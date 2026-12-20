// 問15 SeatReservation。reserve(seat, name)（予約済みなら "予約済みです: <seat>" の Error。
// 何も返さない）。cancel(seat)（何も返さない）。seatsOf(name) でその人の席を、予約した順に返す
//     例: reserve("A1", "山田") → seatsOf("山田") は ["A1"]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中で持つ配列を返すときは、コピーを返してください。
// move(from: string, to: string): boolean は予約があり移動先が空いているときだけ、
//   予約順を保って席を移します。成功なら true、同じ席や移動できない場合は何もせず false です。
//
// 復習 問4、問7、問14、06章Q02問19、06章Q04問19

export class SeatReservation {}
