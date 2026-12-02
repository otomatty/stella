// 問1 作業名と時間を表示する
// 引数の作業記録から、作業名と時間を中点「・」でつないだ文字列を返します。
// 例は「設計レビュー・30分」「準備・0分」「設計レビュー・未入力」です。
// 作業記録の型は ../shared/records.ts で読めます。

import type { WorkRecord } from "../shared/records.ts";

export function formatRecord(record: WorkRecord): string {
  return record.title;
  // TODO: 作業時間を表示する。
}
