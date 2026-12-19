// 問17 { year, month, day } を「2026-12-04」の形にする（月と日は2桁）
//     例: ymd({ year: 2026, month: 12, day: 4 }) → "2026-12-04"
// 引数と戻り値には型注釈を付けてください。
// オブジェクトは引数の位置で分割代入してください。
//
// 追加する関数も同じファイルから export します。
// calendarText({year,month=1,day=1}: {year:number;month?:number;day?:number}): string
// 年は正の整数。月が1〜12の整数、日がその月に存在する整数なら ymd で表示し、違えば Error です。
// うるう年は400の倍数、または4の倍数で100の倍数でない年です。
// 例　calendarText({year:2000,month:2,day:29}) → "2000-02-29"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習　問5、問12、問14、04章Q08問5、05章Q04問14

export function ymd() {}
