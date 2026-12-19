// 問20 重複を除いた配列を返す。順番は最初に出てきた順
//     例: uniqueOf("a", "b", "a") → ["a", "b"]
// 引数と戻り値には型注釈を付けてください。
// 個数が決まっていない引数は、...numbers: number[] のような残余引数で受け取ってください。

export function uniqueOf(...items: string[]): string[] {
  const result: string[] = [];
  for (const item of items) {
    if (!result.includes(item)) {
      result.push(item);
    }
  }
  return result;
}

export function addTags(saved: string[], ...groups: (readonly string[])[]): string {
  const all: string[] = [];
  for (const group of groups) {
    for (const raw of group) {
      const tag = raw.trim().toLowerCase();
      if (tag !== "" && !saved.includes(tag)) {
        all.push(tag);
      }
    }
  }
  const added = uniqueOf(...all);
  saved.push(...added);
  return added.map((tag) => `#${tag}`).join(" ");
}
