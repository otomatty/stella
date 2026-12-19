// 問10 小文字にして、Plan のどれかならそれを返す。違えば undefined
//     例: parsePlan("Pro") → "pro"
// 引数と戻り値に型注釈を付ける。
// 定義済みの Plan 型を使う。
//
// 追加する関数も同じファイルから export します。
// nextPlan(text: string): Plan | "不明"
// 前後の空白を除いて parsePlan で読み取り、問9の規則で1段上を返します。
// free は pro、pro と enterprise は enterprise です。読めなければ「不明」です。
// 例　nextPlan(" Free ") → "pro"
//
// 復習　問2、問9、01章Q05問9、03章Q01問15

export type Plan = "free" | "pro" | "enterprise";

export function parsePlan() {}
