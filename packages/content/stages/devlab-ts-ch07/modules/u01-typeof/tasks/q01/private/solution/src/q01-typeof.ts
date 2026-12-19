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

// 値を直せば型も変わるので、型と値の食い違いが起きない。型を2か所で書き直す手間もない
export const DEFAULT_CONFIG = {
  host: "localhost",
  port: 3000,
  debug: false,
  features: { chat: true, video: false },
};

export const THEMES = ["light", "dark", "system"] as const;

export type Config = typeof DEFAULT_CONFIG;

export function mergeConfig(partial: { host?: string; port?: number; debug?: boolean }): Config {
  return { ...DEFAULT_CONFIG, ...partial };
}

export type Theme = (typeof THEMES)[number];

export function isTheme(text: string): text is Theme {
  return THEMES.some((theme) => theme === text);
}

export function buildConfig(input: {
  theme: string;
  host?: string;
  port?: number;
  debug?: boolean;
}): { theme: Theme; settings: Config } | undefined {
  const { theme, ...options } = input;
  if (!isTheme(theme)) {
    return undefined;
  }
  const p = options.port;
  if (p !== undefined && (!Number.isInteger(p) || p < 1 || p > 65535)) {
    return undefined;
  }
  const value = mergeConfig(options);
  return { theme, settings: { ...value, features: { ...value.features } } };
}
