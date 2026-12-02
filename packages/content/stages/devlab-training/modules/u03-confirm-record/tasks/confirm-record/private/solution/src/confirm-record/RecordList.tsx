import { formatRecord } from "../shared/format-record";
import type { WorkRecord } from "../shared/types";

interface RecordListProps {
  records: readonly WorkRecord[];
  onConfirm: (id: string) => void;
}

export function RecordList({ records, onConfirm }: RecordListProps) {
  return (
    <ul aria-label="作業記録">
      {records.map((record) => (
        <li key={record.id}>
          <span>{formatRecord(record)}</span>
          <span>{record.status === "draft" ? "下書き" : "確定"}</span>
          {record.status === "draft" && (
            <button
              type="button"
              onClick={() => {
                onConfirm(record.id);
              }}
            >
              確定する
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
