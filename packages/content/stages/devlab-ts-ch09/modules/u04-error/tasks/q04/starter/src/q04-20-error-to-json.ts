// 問20 error が Error なら { name, message }（name はエラーの name）、そうでなければ { name: "Unknown",
// message: String(error) } を返す
//     例: errorToJson(new NotFoundError("ユーザー")) → { name: "NotFoundError",
//   message: "ユーザー が見つかりません" }
// 引数と戻り値に型注釈を付けます。
// エラーの種類は instanceof で見分けます。
//
// 追加する関数も同じファイルから export します。
// dailyErrors(events: readonly { at: Date; error: unknown }[]): Map<string, { name: string; message: string }[]>
// ローカル日付（YYYY-MM-DD）ごとに errorToJson の結果を並べます。
// AggregateError はその直下の errors の各要素を順に処理し、空なら記録しません。
// 同じ日で name と message が両方同じ記録は最初だけ残します。無効な日時は飛ばし、日付は記録の初出順です。
//
// 復習　問9、問14、問19、09章Q01問12、09章Q02問18、09章Q03問16

export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

export class NotFoundError extends HttpError {
  constructor(resource: string) {
    super(404, `${resource} が見つかりません`);
    this.name = "NotFoundError";
  }
}

export function errorToJson() {}
