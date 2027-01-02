// 問6 URL として読める候補を選ぶ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. isValidUrl
//   引数: text（string）
//   戻り値: boolean
//     URL として読める → true
//     読めない → false
//   条件: function で宣言し、new URL(text) を try-catch で囲む
//   例: isValidUrl("example.com") → false
//
// 2. selectUrl
//   引数: text（string）※ 優先する候補
//   引数: fallback（string）※ 予備の候補
//   戻り値: { ok: true; url: string } | { ok: false }
//     text が使える → ok は true、url には整えた text
//     text が使えず fallback が使える → ok は true、url には整えた fallback
//     どちらも使えない → { ok: false }
//   条件: 各候補は前後の空白を除いて整え、isValidUrl で上から順に確かめる
//   例: selectUrl(" https://a.example ", "https://b.example") → { ok: true, url: "https://a.example" }
//   例: selectUrl("/", " https://b.example ") → { ok: true, url: "https://b.example" }
//
// 復習 問3、問5、03章Q05問8

export function isValidUrl() {}
