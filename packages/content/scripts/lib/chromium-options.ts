import { existsSync } from "node:fs";
import type { LaunchOptions } from "playwright";

const cloudChromium = "/opt/pw-browsers/chromium";

export function chromiumExecutableOptions(): Pick<LaunchOptions, "executablePath"> {
  return existsSync(cloudChromium) ? { executablePath: cloudChromium } : {};
}
