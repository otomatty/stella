// 問1 週報の合計を確定分に変える
// 週報の一覧には指定週の全記録を残し、合計には確定した記録の時間だけを含めます。
// sum-week.ts で集計する条件を変え、画面の「合計」を「確定分の合計」に変えます。
// 下書きを確定したら、再読み込みせずに確定分の合計を更新します。
// 下書きだけの週の合計は0分です。別の週の確定分は合計に入りません。

import { useState } from "react";
import { RecordList } from "../shared/RecordList";
import { records } from "../shared/records";
import { sumWeek } from "./sum-week";
import type { WorkRecord } from "../shared/types";

interface AppProps {
  initialRecords?: readonly WorkRecord[];
}

export function App({ initialRecords = records }: AppProps) {
  const [workRecords, setWorkRecords] = useState(initialRecords);
  const weeks = [...new Set(workRecords.map((record) => record.week))].sort();
  const [week, setWeek] = useState(weeks[0] ?? "");
  const weekRecords = workRecords.filter((record) => record.week === week);

  function confirmRecord(id: string) {
    setWorkRecords((current) =>
      current.map((record) =>
        record.id === id ? { ...record, status: "confirmed" } : record,
      ),
    );
  }

  return (
    <main>
      <h1>週報</h1>
      <label htmlFor="week">対象週</label>
      <select
        id="week"
        value={week}
        onChange={(event) => {
          setWeek(event.target.value);
        }}
      >
        {weeks.map((value) => (
          <option key={value}>{value}</option>
        ))}
      </select>
      <p>合計：{sumWeek(workRecords, week)}分</p>
      <RecordList records={weekRecords} onConfirm={confirmRecord} />
    </main>
  );
}
