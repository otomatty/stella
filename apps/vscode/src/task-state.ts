import * as vscode from "vscode";

const didOpen = new vscode.EventEmitter<string>();
export const onDidChangeTaskState = didOpen.event;

/** 問題ごとの保存済みの結果を、課題のファイルを開いたときに読み直す。 */
export function notifyProblemTaskOpened(root: string): void {
  didOpen.fire(root);
}
