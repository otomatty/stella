// 問11 shared/q05-modules.lib の formatYen を、このファイルからそのまま re-export する（export { … } from …）
//     例: このファイルから import した formatYen が、shared/q05-modules.lib の formatYen と同じものになる

export { formatYen } from "./shared/q05-modules.lib";

import { formatYen as yen } from "./shared/q05-modules.lib";
export function totalLabel(prices: readonly number[]): string {
  return yen(prices.reduce((total, n) => total + n, 0));
}
