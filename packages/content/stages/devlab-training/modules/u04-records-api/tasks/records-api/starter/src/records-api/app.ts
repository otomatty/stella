// 問1 週報の記録を API で返す
// Hono で週の記録を返す処理と、指定した記録を確定する処理を実装します。
// GET /weeks/:week/records は 200 と { week, records, total } を返します。
// 週は年4桁、大文字の W、週番号2桁です (例 2026-W10)。暦上の週番号の範囲は検査対象外です。
// 週の形式が違う場合は 400 と { error: "理由を伝える文" } を返します。
// 指定週の記録を一覧に残し、配布済みの sumWeek で下書きも含めた合計分数を出します。
// 記録のない週は空の一覧と合計0分を返します。
// POST /records/:id/confirm は URL の ID で記録を探し、状態を confirmed にします。
// 200 と確定した記録を返します。更新はメモリに保持し、同じアプリの次の GET にも反映します。
// ID が見つからない場合は 404 と { error: "理由を伝える文" } を返します。

import { Hono } from "hono";
import { records } from "../shared/records";
import type { WorkRecord } from "../shared/types";

export function createApp(initialRecords: readonly WorkRecord[] = records) {
  const app = new Hono();
  const workRecords = initialRecords.map((record) => ({ ...record }));

  app.get("/weeks/:week/records", (c) => {
    const week = c.req.param("week");
    // TODO: 対象週を検証し、一覧を絞り込んで合計を出す。
    return c.json({ week, records: workRecords, total: 0 }, 200);
  });

  app.post("/records/:id/confirm", (c) => {
    // TODO: ID で探し、該当する記録を確定する。
    return c.json({ error: "未実装" }, 501);
  });

  return app;
}

export const app = createApp();
