import { sql } from "drizzle-orm";
import { hasOnlyManualTaskPass } from "./task-pass-source.js";

/** members (id, joined_at) と published_stages (id) からグループの課題合格を求める。 */
export const groupTaskPasses = sql`
  from members m
  join task_progress tp on tp.user_id = m.id
  join tasks t on t.id = tp.task_id and t.active = 1 and t.variant_of is null
  join sections u on u.id = t.section_id
  join published_stages s on s.id = u.stage_id
  where tp.status in ('passed', 'ai-passed') and tp.passed_at >= m.joined_at
    and not ${hasOnlyManualTaskPass(sql`tp.user_id`, sql`tp.task_id`)}
`;
