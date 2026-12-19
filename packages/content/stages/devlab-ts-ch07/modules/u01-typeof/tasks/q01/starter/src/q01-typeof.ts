// 問題
// 値から型を作ると、値を直したときに型も一緒に変わるので、書き直し忘れがなくなります。
// 型の位置で typeof 値 と書くと、その値の型になります。定数 DEFAULT_CONFIG と THEMES は定義済みです。
//
// 1. 型 Config を、typeof を使って DEFAULT_CONFIG から作って export する
//
// 2. mergeConfig(partial) を書く。partial は host、port、debug をそれぞれ省略できるオブジェクト。
//    DEFAULT_CONFIG に partial を重ねた、新しい Config を返す（features はそのまま）
//
// 3. 型 Theme を、THEMES から作って export する（"light" | "dark" | "system" になる）
//    ヒント: (typeof THEMES)[number] は「配列の要素の型」を表す
//
// 4. isTheme(text) を書く。Theme のどれかなら true。戻り値の型は text is Theme
//
// 説明すること（答えは、この下に // のコメントで書く）
// - 型 Config を手で書いた場合と比べて、typeof で作ると何がうれしいか
// 定義済みの定数は書き換えず、関数の引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// buildConfig(input: { theme: string; host?: string; port?: number; debug?: boolean }): { theme: Theme;
//   settings: Config } | undefined
// isTheme でテーマを確かめ、ポートが指定されたら1〜65535の整数かを確かめます。
// どちらか不正なら undefined。正しければ、テーマを除いた設定に mergeConfig を使い、
// features もコピーした設定とテーマを返します。
// 例　buildConfig({theme:"blue"}) → undefined
//
// 復習　問16、問17、問20、06章Q02問12、06章Q05問13

export const DEFAULT_CONFIG = {
  host: "localhost",
  port: 3000,
  debug: false,
  features: { chat: true, video: false },
};

export const THEMES = ["light", "dark", "system"] as const;

export type Config = unknown;

export function mergeConfig() {}

export type Theme = unknown;

export function isTheme() {}
