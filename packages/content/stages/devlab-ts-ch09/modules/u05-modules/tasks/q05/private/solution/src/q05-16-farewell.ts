// 問16 下の関数 farewell を、このファイルのデフォルト export にする（export default）
//     例: import farewell from "./q05-16-farewell" で使える

function farewell(name: string): string {
  return `さようなら、${name}さん`;
}

export default farewell;

import greet from "./shared/q05-modules.lib";
export function visitors(
  names: readonly string[],
  leaving: ReadonlySet<string>,
): Map<string, string> {
  const result = new Map<string, string>();
  for (const name of new Set(names)) {
    result.set(name, leaving.has(name) ? farewell(name) : greet(name));
  }
  return result;
}
