// 問12 人 { firstName, lastName } を「姓 名」の順に半角スペースでつなぐ
//     例: fullNameOf({ firstName: "太郎", lastName: "山田" }) → "山田 太郎"
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
//
// 追加する関数も同じファイルから export します。
// nameTag(person: { firstName: string; lastName: string }, number: number): { label: string; number: number }
// 名と姓それぞれの前後の空白を除きます。fullNameOf で表示名を作り、
// 番号とまとめて新しいオブジェクトにします。元の人の情報は変更しません。
// 例　nameTag({firstName:" 花 ",lastName:" 森 "},7) → {label:"森 花",number:7}
//
// 復習　問1、問4、問5、01章Q02問6、01章Q05問9

export function fullNameOf() {}
