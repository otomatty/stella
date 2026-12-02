export function validatePostalCode(value) {
  if (value.length !== 7 || /[^0-9]/.test(value)) {
    return "郵便番号は半角数字7桁で入力してください。";
  }
  return "";
}
