// 問16 「50%」の形の文字列を数値 50 にする。
// 「%」で終わっていない、または数値にならなければ「割合ではありません: <text>」の失敗
//     例: parsePercent("50%") → { ok: true, value: 50 }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
// 数値部分が空白だけの場合と、有限な数でない場合も失敗にします。
//
// 追加する関数も同じファイルから export します。
// discounted(price: number, text: string): Result
// 0以上の整数の価格から parsePercent の割合を引き、1円未満を切り捨てます。
// 読み取り失敗はそのまま、0〜100の外は「範囲外」の失敗です。
// 例　discounted(101,"10%") → {ok:true,value:90}
//
// 復習　問8、問9、問15、03章Q01問15、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function parsePercent() {}
