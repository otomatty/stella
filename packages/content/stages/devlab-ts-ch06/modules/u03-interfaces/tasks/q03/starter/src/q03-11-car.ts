// 問11 interface Vehicle（wheels: number、move(): string）と、それを実装する class Bike（wheels は 2、
// move は "スイスイ"）と class Car（wheels は 4、move は "ブーン"）を書く
//     例: new Car().move() → "ブーン"
// 型は interface で宣言し、クラスには implements Vehicle を付けてください。
// 引数と戻り値には型注釈を付けてください。
// ここに Vehicle、Bike、Car を書く
//
// 追加する関数も同じファイルから export します。
// moves(vehicles: readonly Vehicle[], minWheels: number): string[]
// 車輪が minWheels 個以上の乗り物だけを選んで move を呼び、入力順に結果を返します。
// 例 moves([new Car(),new Bike(),{wheels:3,move:()=>"三輪"}],3) → ["ブーン","三輪"]
//
// 復習 問1、問5、問6、05章Q07問4、06章Q01問16
