// 問14 型 Product を Named & Priced & Identified として定義して export し、productText(product: Product) を書く。「#1 りんご 150円」
//     例: productText({ id: 1, name: "りんご", price: 150 }) → "#1 りんご 150円"
// 引数と戻り値に型注釈を付ける。
// type を使って、& でつないだ型に名前を付ける。

export type Named = { name: string };

export type Priced = { price: number };

export type Identified = { id: number };

export type Product = Named & Priced & Identified;

export function productText(product: Product): string {
  return `#${product.id} ${product.name} ${product.price}円`;
}

export function saleLabel(product: Product, option: { coupon?: number }): string {
  const price = Math.max(0, product.price - (option.coupon ?? 0));
  return productText({ ...product, price });
}
