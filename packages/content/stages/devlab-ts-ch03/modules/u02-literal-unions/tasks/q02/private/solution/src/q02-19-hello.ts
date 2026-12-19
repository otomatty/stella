// 問19 型 Lang（"ja" か "en"）を定義して export し、hello(lang: Lang) を書く。ja は "こんにちは"、en は "Hello"。戻り値は "こんにちは" | "Hello"
//     例: hello("en") → "Hello"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、リテラル型のユニオンを定義する。

export type Lang = "ja" | "en";

export function hello(lang: Lang): "こんにちは" | "Hello" {
  return lang === "ja" ? "こんにちは" : "Hello";
}

export function welcomeUsers(
  users: readonly { name: string; lang?: Lang }[],
  fallback: Lang,
): string[] {
  const result: string[] = [];
  for (const user of users) {
    const name = user.name.trim();
    if (name !== "") {
      const lang = user.lang ?? fallback;
      result.push(lang === "ja" ? `${hello(lang)}、${name}さん` : `${hello(lang)}, ${name}`);
    }
  }
  return result;
}
