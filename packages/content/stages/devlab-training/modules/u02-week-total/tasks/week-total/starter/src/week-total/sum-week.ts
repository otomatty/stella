// 問1 指定した週の合計を出す
// 作業記録の配列と対象週を受け取り、その週の作業時間を分単位で返します。
// 対象週なら下書きも足します。未入力の時間は0分として扱い、記録のない週は0分を返します。
// 例として、同じ週の確定30分と下書き20分を足すと50分です。
// other-week.test.ts に、別の週の記録を加える前後を比べるテストを書きます。

import type { WorkRecord } from "../shared/records.ts";

export function sumWeek(records: readonly WorkRecord[], week: string): number {
  // TODO: 件数を数える代わりに、指定した週の作業時間を足す。
  return records.filter((record) => record.week === week).length;
}
