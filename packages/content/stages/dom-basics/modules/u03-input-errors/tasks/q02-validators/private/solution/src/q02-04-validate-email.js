export function validateEmail(value) {
  return value.includes("@") ? "" : "メールアドレスに@を含めてください。";
}
