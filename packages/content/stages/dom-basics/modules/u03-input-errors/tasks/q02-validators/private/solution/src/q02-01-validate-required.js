export function validateRequired(value) {
  return value.trim() === "" ? "入力してください。" : "";
}
