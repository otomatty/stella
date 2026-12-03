export function temperatureLabel(temperature) {
  if (temperature < 0) {
    return "氷点下";
  } else if (temperature < 15) {
    return "寒い";
  } else if (temperature < 25) {
    return "穏やか";
  } else {
    return "暑い";
  }
}
