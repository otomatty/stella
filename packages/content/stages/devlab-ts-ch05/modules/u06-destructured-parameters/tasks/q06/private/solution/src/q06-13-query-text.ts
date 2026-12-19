// 問13 { q, limit } を「q=…&limit=…」にする。limit を省略したら 10
//     例: queryText({ q: "ts" }) → "q=ts&limit=10"
// 引数と戻り値には型注釈を付けてください。
// オブジェクトは引数の位置で分割代入してください。
// 省略できるプロパティには型で ? を付け、分割代入でデフォルト値を指定してください。

export function queryText({ q, limit = 10 }: { q: string; limit?: number }): string {
  return `q=${q}&limit=${limit}`;
}

export function queryPage({
  q,
  page = 1,
  limit = 10,
}: {
  q: string;
  page?: number;
  limit?: number;
}): string {
  const head = queryText({ q: encodeURIComponent(q.trim()), limit });
  return `${head}&offset=${(page - 1) * limit}`;
}
