// 問20 動物 Animal(name) の name を protected にし、それを継承した PetDog の speak() で "ポチ: ワン"
// を返す。protected は、そのクラスと継承したクラスの中からだけ使える
//     例: new PetDog("ポチ").speak() → "ポチ: ワン"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 作った後に値を変えないフィールドには readonly を付けてください。
// ここに Animal と PetDog を書く
// Animal と PetDog の両方を export します。name は protected readonly です。
// PetDog の respond(allow: (caller: string) => boolean,
// ...callers: string[]): string[] は呼び手の前後の空白を除き、空欄を除いて順に判定します。
// 許可した呼び手ごとに「呼び手 → ポチ: ワン」の形で speak() の結果を使い、今回の応答を並べて返します。
// 全応答は private の配列に残します。history(): string[] はそのコピーです。
//
// 復習　問13、問15、問18、05章Q05問18、05章Q07問4、06章Q01問20
