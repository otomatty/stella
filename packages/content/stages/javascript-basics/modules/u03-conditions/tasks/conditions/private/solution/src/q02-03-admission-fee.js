export function admissionFee(age) {
  if (age < 6) {
    return 0;
  } else if (age < 18) {
    return 500;
  } else if (age < 65) {
    return 1000;
  } else {
    return 700;
  }
}
