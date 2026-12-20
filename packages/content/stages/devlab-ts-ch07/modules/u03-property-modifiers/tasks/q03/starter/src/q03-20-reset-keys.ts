// 問20 options の、keys に並べたプロパティだけを DEFAULT_OPTIONS の値に戻した新しい Options を返す。
// keys は readonly (keyof Options)[]
//     例: resetKeys({ size: 20, color: "red", bold: true }, ["size"]) → { size: 12, color: "red", bold: true }
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// 初期値の定数から、リセット可能な項目名の型 SettingKey を keyof と typeof で作って export します。
// saveSettings は function で宣言し、reset と changed の要素に SettingKey を使います。
// saveSettings(base: Readonly<Options>, patch: Partial<Options>, reset: readonly SettingKey[]): {
//   value: Readonly<Required<Options>>; changed: SettingKey[] }
// 変更を上書きしてから resetKeys で指定項目を初期値に戻します。最終結果を新しいオブジェクトとして凍結し、
// 元と異なる項目だけを size、color、bold の順で返します。
//
// 復習 問2、問8、問17、07章Q01問3、07章Q02問3

export type Options = { size: number; color: string; bold: boolean };

export const DEFAULT_OPTIONS: Options = { size: 12, color: "black", bold: false };

export function resetKeys() {}
