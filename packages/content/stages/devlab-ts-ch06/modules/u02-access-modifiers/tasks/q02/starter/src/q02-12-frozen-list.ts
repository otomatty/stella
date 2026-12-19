// 問12 FrozenList(items: readonly string[])。受け取った配列のコピーを private に持つ。
// at(i) で i 番目（なければ undefined）、size() で数を返す
//     例: new FrozenList(["a", "b"]).at(1) → "b"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
// 作った後に値を変えないフィールドには readonly を付けてください。
// copy(start = 0, count?: number): string[] で start 番目から最大 count 件のコピーを返します。
//   省略時は末尾まで。指定値は0以上の整数です。
//
// 復習　問5、問10、問11、05章Q03問19、06章Q01問10

export class FrozenList {}
