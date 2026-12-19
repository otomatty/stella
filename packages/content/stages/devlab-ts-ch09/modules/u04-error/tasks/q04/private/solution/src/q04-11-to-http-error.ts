// 問11 status が 404 なら NotFoundError("ページ")、それ以外なら HttpError(status, `HTTP ${status}`) を作って返す（投げずに返す）
//     例: toHttpError(500).message → "HTTP 500"
// 引数と戻り値に型注釈を付けます。
// 定義済みのエラークラスを使います。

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

export function toHttpError(status: number): HttpError {
  return status === 404 ? new NotFoundError("ページ") : new HttpError(status, `HTTP ${status}`);
}

export function httpErrors(codes: readonly number[]): Map<number, HttpError> {
  const table = new Map<number, HttpError>();
  for (const code of codes) {
    if (Number.isInteger(code) && code >= 400 && code <= 599 && !table.has(code)) {
      table.set(code, toHttpError(code));
    }
  }
  return table;
}
