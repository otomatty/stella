// 問9 error が HttpError ならその status、そうでなければ undefined を返す
//     例: httpStatusOf(new HttpError(500, "x")) → 500
// 引数と戻り値に型注釈を付けます。
// エラーの種類は instanceof で見分けます。
// 定義済みのエラークラスを使います。
//
// 追加する関数も同じファイルから export します。
// httpCodes(errors: readonly unknown[]): number[]
// httpStatusOf で取り出せたコードだけを Set で重複を除いて初出順に並べます。
// 例　httpCodes([new HttpError(503,"x"),new NotFoundError("本"),{status:418},new HttpError(503,"y")]) →
//   [503,404]
//
// 復習　問2、問8、06章Q04問11、08章Q03問5、09章Q02問2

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

export function httpStatusOf() {}
