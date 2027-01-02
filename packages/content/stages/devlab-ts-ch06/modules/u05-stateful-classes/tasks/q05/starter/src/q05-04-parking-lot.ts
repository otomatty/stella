// 問4 車の出入りを記録し、駐車場の空きを数える
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス ParkingLot
//   コンストラクタの引数: capacity（number）※ 停められる台数。private のフィールドに入れる（名前は自由）
//   条件: 停まっている車も private のフィールドに持つ（名前は自由）
//
// メソッド park
//   引数: car（string）
//   戻り値: boolean
//     空きがないか、car がすでに停まっている → 停めずに false
//     それ以外 → car を停めて true
//
// メソッド leave
//   引数: car（string）
//   戻り値: void
//     car を駐車場から出す。停まっていなければ何もしない
//
// メソッド free
//   引数: なし
//   戻り値: number
//     空きの台数
//   例:
//     const lot = new ParkingLot(1);
//     lot.park("A") → true
//     lot.park("B") → false
//     lot.leave("A");
//     lot.free() → 1
//
// 復習 問1、問2、06章Q02問19

export class ParkingLot {}
