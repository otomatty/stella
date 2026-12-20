// 問13 Session。トークン（string | null）は private（初期値 null）。
// login(token) と logout()（何も返さない）。isLoggedIn() でログイン中なら true
//     例: login("t") の後の isLoggedIn() → true
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
// run(action: () => string): string | undefined はログイン中だけ action を1回呼んでその結果を返します。
//   空文字のトークンでもログイン中です。
//
// 復習 問3、問8、問9、05章Q07問4、06章Q01問16

export class Session {}
