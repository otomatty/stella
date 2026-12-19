// 問13 shared/q05-modules.lib のデフォルト export を、greetUser という名前で re-export する（export { default as … } from …）
//     例: greetUser("佐藤") → "ようこそ、佐藤さん"

export { default as greetUser } from "./shared/q05-modules.lib";

import greet from "./shared/q05-modules.lib";
export function greetCounts(names: readonly string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const raw of names) {
    const name = raw.trim();
    if (name !== "") {
      const greeting = greet(name);
      counts.set(greeting, (counts.get(greeting) ?? 0) + 1);
    }
  }
  return counts;
}
