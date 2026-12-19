// 問16 ファイル名の拡張子（最後の「.」より後ろ）を返す。「.」がなければ空の文字列
//     例: extension("photo.jpeg") → "jpeg"
// 戻り値には型注釈を付けてください。
// lastIndexOf と slice が使えます。
export function extension(fileName: string): string {
  const dot = fileName.lastIndexOf(".");
  return dot === -1 ? "" : fileName.slice(dot + 1);
}

export function isPreview(fileName: string): boolean {
  const file = fileName.trim();
  const ext = extension(file).toLowerCase();
  return file.lastIndexOf(".") > 0 && (ext === "png" || ext === "jpg");
}
