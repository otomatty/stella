// 問17 分割代入で名前を付け替えて（const { id: value, name: label } = item）、{ value, label } を返す
//     例: toOption(りんご) → { value: 1, label: "りんご" }
// 引数と戻り値には型注釈を付けます。
// 定義済みの Item 型を使います。

export type Item = { id: number; name: string; price: number; stock: number };

export function toOption(item: Item): { value: number; label: string } {
  const { id: value, name: label } = item;
  return { value, label };
}

export function purchaseOption(
  item: Item,
  options: { label?: string },
): { value: number; label: string; disabled: boolean } {
  const base = toOption(item);
  const title = options.label ?? base.label;
  const disabled = item.stock === 0;
  const suffix = disabled ? "売切" : `残り${item.stock}`;
  return { ...base, label: `${title}（${suffix}）`, disabled };
}
