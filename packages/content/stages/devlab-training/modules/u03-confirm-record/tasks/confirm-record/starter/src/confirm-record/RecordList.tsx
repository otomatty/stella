// 問1 一覧から下書きを確定する
// 作業記録の各行に「下書き」または「確定」を表示します。
// 下書きの行にだけ「確定する」ボタンを置きます。
// ボタンを押すと、押した行の ID を onConfirm に渡します。
// 作業名が同じ行も、../shared/types.ts の WorkRecord にある文字列の ID で区別します。

import { formatRecord } from "../shared/format-record";
import type { WorkRecord } from "../shared/types";

interface RecordListProps {
  records: readonly WorkRecord[];
  onConfirm: (id: string) => void;
}

export function RecordList({ records }: RecordListProps) {
  return (
    <ul aria-label="作業記録">
      {records.map((record) => (
        <li key={record.id}>
          <span>{formatRecord(record)}</span>
          {/* TODO: 状態を表示し、下書きなら確定ボタンから onConfirm に ID を渡す。 */}
        </li>
      ))}
    </ul>
  );
}
