// 問7 Error を継承したクラス ValidationError を書く。constructor(field, message) で、
// field（文字列）を readonly で持つ。name は "ValidationError"
//
// 入力: constructor の引数 field（文字列）と message（文字列）
// 出力: Error を継承したクラス ValidationError。field（文字列）を読み取り専用のプロパティとして持ち、
// name は "ValidationError"、message は渡した message
// 例:
//   new ValidationError("email", "形が違います").field → "email"
//   new ValidationError("email", "形が違います").message → "形が違います"
//   new ValidationError("email", "形が違います").name → "ValidationError"
// 条件:
//   - Error を継承する（extends Error）
//   - field は readonly で持つ
//   - constructor の引数に型注釈を付ける
//   - any は使わない
//
// 復習　問1、問6、06章Q02問1、06章Q04問3

export class ValidationError {}
