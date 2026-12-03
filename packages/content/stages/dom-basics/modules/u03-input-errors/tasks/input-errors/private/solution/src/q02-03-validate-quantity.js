export function validateQuantity(value) {
  const text = value.trim();
  if (text === "") {
    return "数量は1〜10の整数で入力してください。";
  }
  const quantity = Number(text);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    return "数量は1〜10の整数で入力してください。";
  }
  return "";
}
