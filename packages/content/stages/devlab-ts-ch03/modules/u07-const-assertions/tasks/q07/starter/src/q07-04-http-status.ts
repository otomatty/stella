// 問4 検索結果に合う HTTP ステータスコードを返す
// 定数を1つ、関数を1つ書く。どちらも export する。
//
// 1. 定数 HTTP_STATUS
//   値: { ok: 200, notFound: 404 }
//   型: { readonly ok: 200; readonly notFound: 404 }
//   条件: 宣言に as const を付ける
//
// 2. statusCode
//   引数: found（boolean） ※ 見つかったかどうか
//   戻り値: 200 | 404
//     found が true → HTTP_STATUS.ok
//     found が false → HTTP_STATUS.notFound
//   例: statusCode(true) → 200
//   例: statusCode(false) → 404
//
// 復習 問2、問3、03章Q04問16

// ここから下に書く
