// 問8 interface Animal（name: string）と、それを継承した interface Dog（breed: string を足す）、関数 dogLabel(dog: Dog) を書く。"ポチ（柴）"
//     例: dogLabel({ name: "ポチ", breed: "柴" }) → "ポチ（柴）"
// 型は interface で宣言してください。
// インターフェースの継承には extends を使ってください。
// 引数と戻り値には型注釈を付けてください。
export interface Animal {
  name: string;
}

export interface Dog extends Animal {
  breed: string;
}

export function dogLabel(dog: Dog): string {
  return `${dog.name}（${dog.breed}）`;
}
