// 問題
// 下のコードは、ネットショップのカートの計算を1つのファイルにまとめたものです。
// 前の3問で移したコードを下から取り除き、このファイル（q05-modules.ts）には re-export だけを残します。
//
//   q05-modules-price.ts   TAX_RATE と priceWithTax を、名前付き export にする
//   q05-modules-format.ts  formatYen を、デフォルト export にする
//   q05-modules-cart.ts    型 CartItem と、addItem・cartTotal・cartSummary を、名前付き export にする。
//                          q05-modules-price.ts と q05-modules-format.ts から、使うものを import する
//
// 各ファイルの名前付きの公開項目をすべて export * from の形でまとめます。
// デフォルトの formatYen だけは別に、名前付きで再公開してください。
// 例　別のファイルから読み込んだ cartSummary と、カートのファイルの cartSummary は同じ関数です。
//
// 説明すること（答えは、この下に // のコメントで書く）
// - デフォルトの formatYen だけを別に再公開する必要がある理由
//
// 集計用の関数は前の3問で作ったものをそのまま公開します。旧版のファイルで合格済みなら、
// そのファイルの公開項目だけでかまいません。
//
// 復習　問11、問12、問13、問14、09章Q01問11、09章Q02問18、09章Q03問8、09章Q04問7

export const TAX_RATE = 0.1;

export type CartItem = { name: string; price: number; quantity: number };

export function priceWithTax(price: number): number {
  return Math.round(price * (1 + TAX_RATE));
}

export default function formatYen(amount: number): string {
  return `${amount.toLocaleString("ja-JP")}円`;
}

// 同じ名前の商品があれば数を足し、なければ末尾に足した新しい配列を返す
export function addItem(items: readonly CartItem[], item: CartItem): CartItem[] {
  if (!items.some((i) => i.name === item.name)) {
    return [...items, item];
  }
  return items.map((i) =>
    i.name === item.name ? { ...i, quantity: i.quantity + item.quantity } : i,
  );
}

// 税込みの合計金額
export function cartTotal(items: readonly CartItem[]): number {
  return items.reduce((sum, i) => sum + priceWithTax(i.price) * i.quantity, 0);
}

// "2種類 合計880円" の形の文字列
export function cartSummary(items: readonly CartItem[]): string {
  return `${items.length}種類 合計${formatYen(cartTotal(items))}`;
}
