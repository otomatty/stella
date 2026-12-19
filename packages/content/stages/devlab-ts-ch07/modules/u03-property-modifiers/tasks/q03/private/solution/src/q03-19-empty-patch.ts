// 問19 何も指定していない Partial<Options>（空のオブジェクト）を返す
//     例: emptyPatch() → {}
// 戻り値に型注釈を付けます。

export type Options = { size: number; color: string; bold: boolean };

export function emptyPatch(): Partial<Options> {
  return {};
}

export function undoPatch(
  original: Readonly<Options>,
  ...patches: Partial<Options>[]
): Partial<Options> {
  let now = { ...original };
  for (const patch of patches) {
    now = { ...now, ...patch };
  }
  const undo = emptyPatch();
  if (original.size !== now.size) {
    undo.size = original.size;
  }
  if (original.color !== now.color) {
    undo.color = original.color;
  }
  if (original.bold !== now.bold) {
    undo.bold = original.bold;
  }
  return undo;
}
