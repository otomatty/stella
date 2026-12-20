// 問6 a ÷ b を返す。b が 0 なら、error が「0で割ることはできません」の失敗
//     例: safeDivide(6, 3) → { ok: true, value: 2 }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
//
// 復習 問1、問2、01章Q06問1

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function safeDivide() {}
