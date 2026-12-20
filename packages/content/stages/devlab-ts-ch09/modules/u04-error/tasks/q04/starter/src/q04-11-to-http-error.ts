// 問11 status が 404 なら NotFoundError("ページ")、それ以外なら HttpError(status,
// `HTTP ${status}`) を作って返す（投げずに返す）
//     例: toHttpError(500).message → "HTTP 500"
// 引数と戻り値に型注釈を付けます。
// 定義済みのエラークラスを使います。
//
// 追加する関数も同じファイルから export します。
// httpErrors(codes: readonly number[]): Map<number, HttpError>
// 400〜599 の整数だけを初出順に残し、同じコードに1つだけ toHttpError で作ったインスタンスを対応付けます。
//
// 復習 問6、問9、問10、08章Q03問5、09章Q01問11、09章Q02問2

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

export function toHttpError() {}
