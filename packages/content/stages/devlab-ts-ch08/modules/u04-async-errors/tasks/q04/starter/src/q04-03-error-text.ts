// 問3 成功なら "OK"、Error で失敗したらその message、Error でないもので失敗したら "不明なエラー" を返す
//     例: errorText(Error("通信エラー") で失敗する task) → "通信エラー" で解決する
// async と await を使ってください。
// 失敗は try・catch で受け止めてください。
// 失敗の理由は instanceof Error で確かめてから message を読んでください。
// errorText は async function で宣言します。
//
// 復習 問1、問2、08章Q01問11

export type Task = () => Promise<number>;

export function errorText() {}
