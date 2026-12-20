// 問12 User(name) の role() は "一般"。User を継承した Admin の role() は "管理者"。
// 関数 roles(users: readonly User[]): string[] は "山田: 一般" の形で並べる
//     例: roles([new User("山田"), new Admin("佐藤")]) → ["山田: 一般", "佐藤: 管理者"]
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// ここに User、Admin と関数 roles を書く
//
// 復習 問1、問10、問11、06章Q03問6
