// 問題
// 引数を1つのオブジェクトで受け取り、引数の位置で分割代入する関数を書いてください。
// 例: function createUser({ name, age = 20 }: { name: string; age?: number }) { … }
// 省略できるプロパティは ? を付け、分割代入のところでデフォルト値を書く。戻り値には型注釈を付けること。
//
// 1. createUser({ name, age, role })
//    User を返す。age を省略したら 20、role を省略したら "member"
//
// 2. formatAddress({ zip, pref, city, line })
//    "〒100-0001 東京都千代田区千代田1-1" の形にする。zip は「100-0001」の形。
// line は省略できる（省略したら付けない）
//
// 3. searchQuery({ keyword, limit, sort })
//    "q=<keyword>&limit=<limit>&sort=<sort>" の形にする。limit を省略したら 10、sort を省略したら "new"。
//    sort は "new" か "popular"。keyword は encodeURIComponent で変換する
//
// 追加する関数も同じファイルから export します。
// memberSearch({name,age=20,role="member",limit=10}: {name:string;age?:number;role?:"admin"|"member";
//   limit?:number}): {user: User;query:string}
// 名前の前後の空白を取り、空なら Error。それ以外は createUser と searchQuery を使い、管理者なら popular、
// ほかは new で名前を検索する条件を組み立てます。
// 例　memberSearch({name:" A B "}) → {user:{name:"A B",age:20,role:"member"},query:"q=A%20B&limit=10&sort=new"}
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習　問11、問12、問19、05章Q02問16、05章Q03問18、05章Q04問12、05章Q05問4

export type User = { name: string; age: number; role: "admin" | "member" };

export function createUser() {}

export function formatAddress() {}

export function searchQuery() {}
