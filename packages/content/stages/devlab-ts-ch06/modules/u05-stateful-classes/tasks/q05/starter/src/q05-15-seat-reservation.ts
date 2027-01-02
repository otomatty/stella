// 問15 席を予約し、予約順を保ったまま別の席に移す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス SeatReservation
//   条件: 席と予約した人の名前は private のフィールドに持つ（名前は自由）
//
// メソッド reserve
//   引数: seat（string）※ 席
//   引数: name（string）※ 予約する人の名前
//   戻り値: void
//     name の名前で seat を予約する
//   条件: 予約済みなら、"予約済みです: A1" の形の Error を投げる（A1 は seat）
//
// メソッド cancel
//   引数: seat（string）
//   戻り値: void
//     seat の予約を取り消す
//
// メソッド seatsOf
//   引数: name（string）
//   戻り値: string[]
//     name が予約した席を、予約順に並べた新しい配列
//
// メソッド move
//   引数: from（string）※ 移動元の席
//   引数: to（string）※ 移動先の席
//   戻り値: boolean
//     from が予約済みで to が空席 → 予約を to に移して true
//     同じ席、from に予約がない、または to が予約済み → 何も変えず false
//   条件: 移動しても、もとの予約順での位置を保つ
//   例:
//     const seats = new SeatReservation();
//     seats.reserve("10", "海");
//     seats.reserve("2", "海");
//     seats.move("10", "8") → true
//     seats.seatsOf("海") → ["8", "2"]
//     seats.cancel("8");
//     seats.seatsOf("海") → ["2"]
//
// 復習 問4、問7、問14、06章Q02問19、06章Q04問19

export class SeatReservation {}
