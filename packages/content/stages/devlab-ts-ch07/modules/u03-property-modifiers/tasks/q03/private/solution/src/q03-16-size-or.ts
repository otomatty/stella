// 問16 Partial<Options> の size を返す。なければ fallback
//     例: sizeOr({}, 16) → 16
// 引数と戻り値に型注釈を付けます。

export type Options = { size: number; color: string; bold: boolean };

export function sizeOr(options: Partial<Options>, fallback: number): number {
  return options.size ?? fallback;
}

export function selectSize(
  patches: readonly Partial<Options>[],
  fallback: number,
  accept: (size: number) => boolean,
): number {
  let selected: Partial<Options> = {};
  for (const patch of patches) {
    if (patch.size !== undefined && accept(patch.size)) {
      selected = patch;
    }
  }
  return sizeOr(selected, fallback);
}
