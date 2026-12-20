// 問8 文字列を年齢にする。0〜150 の整数でなければ、error が「年齢ではありません: <text>」の失敗
//     例: parseAge("30") → { ok: true, value: 30 }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
//
// 復習 問2、問7、03章Q01問15

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function parseAge() {}
