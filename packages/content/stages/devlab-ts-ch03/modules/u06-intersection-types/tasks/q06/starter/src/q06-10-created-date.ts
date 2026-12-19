// 問10 createdAt を「2026-12-01」の形にする（toISOString の先頭10文字）
//     例: createdDate({ id: 1, createdAt: 日時 }) → "2026-12-01"
// 引数と戻り値に型注釈を付ける。
// 引数の型には Identified & Timestamped と書く。
//
// 追加する関数も同じファイルから export します。
// createdOn(items: readonly (Identified & Timestamped)[], day: string): number[]
// createdDate が指定された日付と同じレコードの id だけを入力順に返します。日付はUTCの YYYY-MM-DD です。
// 例　createdOn([{id:1,createdAt:new Date("2026-01-02T00:00:00+09:00")},{id:2,
//   createdAt:new Date("2026-01-02T00:00:00Z")}],"2026-01-01") → [1]
// createdDate は function で宣言し、指定された引数または戻り値に & を使ってください。
//
// 復習　問4、問8、03章Q03問20

export type Timestamped = { createdAt: Date };

export type Identified = { id: number };

export function createdDate() {}
