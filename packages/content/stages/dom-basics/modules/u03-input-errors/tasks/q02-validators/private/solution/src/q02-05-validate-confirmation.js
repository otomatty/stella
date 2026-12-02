export function validateConfirmation(value, confirmation) {
  return value === confirmation ? "" : "確認用の入力が一致しません。";
}
