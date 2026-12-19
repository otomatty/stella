// 問19 整数の文字列なら { ok: true, value }、そうでなければ { ok: false,
// error: "整数ではありません: <text>" } を返す（例外は投げない）
//     例: tryParseInt("12") → { ok: true, value: 12 }
// 引数と戻り値に型注釈を付けます。
// 取り出した数値の文字列は Number で変換します。
//
// 追加する関数も同じファイルから export します。
// integersUntilEnd(items: readonly string[]): { values: number[]; errors: string[] }
// 前後の空白を取り、空欄は飛ばし、END があればそこで止めます。
// ほかは tryParseInt の成功値と失敗メッセージをそれぞれ順に並べます。
// 例　integersUntilEnd([" -2 ","x","","0"," END ","1"]) → {values:[-2,0],errors:["整数ではありません: x"]}
//
// 最後に追加する関数も同じファイルから export します。
// totalUntilEnd(items: readonly string[], strict: boolean): number
// integersUntilEnd で得た値を合計します。strict が true で失敗が1つでもあれば、
// 最初のエラー文を使って Error を投げます。false の場合は失敗を無視し、成功がなければ0です。
// 例　totalUntilEnd([" 3 ","x","-1","END","2"],false) → 2
//
// 復習　問2、問13、問18、04章Q03問11、04章Q04問10、04章Q05問3

export function tryParseInt() {}
