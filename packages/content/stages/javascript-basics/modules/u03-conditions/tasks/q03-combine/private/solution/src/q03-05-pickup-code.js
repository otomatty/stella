export function checkPickupCode(inputCode, expectedCode) {
  if (inputCode === "") {
    return null;
  }
  return inputCode === expectedCode;
}
