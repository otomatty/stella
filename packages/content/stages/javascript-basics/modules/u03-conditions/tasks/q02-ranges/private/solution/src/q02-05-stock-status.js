export function stockStatus(stock) {
  if (stock <= 0) {
    return "売り切れ";
  } else if (stock < 5) {
    return "残りわずか";
  } else {
    return "在庫あり";
  }
}
