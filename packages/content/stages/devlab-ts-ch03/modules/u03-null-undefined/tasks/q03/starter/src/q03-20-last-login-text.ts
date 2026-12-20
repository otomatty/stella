// 問20 { lastLoginAt: Date | null } を「2026-12-01」の形にする（toISOString の先頭10文字）。
// null なら「未ログイン」
//     例: lastLoginText({ lastLoginAt: null }) → "未ログイン"
// 引数と戻り値に型注釈を付ける。
// ?. と ?? で、値がない場合を扱う。
//
// 追加する関数も同じファイルから export します。
// loginSummary(users: readonly { name: string; lastLoginAt: Date | null }[]): { latest: string | null;
//   missing: string[] }
// 有効な日時か null が入ります。lastLoginText の日付（UTC、
// YYYY-MM-DD）のうち最も新しいものを latest にします。この形式なら文字列の大小で日付を比べられます。
// 全員未ログインなら null。未ログインの名前は前後の空白を取り入力順に並べます。
// 例 loginSummary([{name:" 海 ",lastLoginAt:null},{name:"A",
//   lastLoginAt:new Date("2026-01-01T01:00:00+09:00")}]) → {latest:"2025-12-31",missing:["海"]}
//
// 復習 問11、問15、問19、02章Q04問5、02章Q06問20、03章Q01問20、03章Q02問17

export function lastLoginText() {}
