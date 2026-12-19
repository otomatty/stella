// 問18 定数 WEEKDAY_LABELS を Record<Weekday, string> として宣言して export し（mon は "月"、
// tue は "火"、wed は "水"、thu は "木"、fri は "金"）、weekdayLabel(day) でその名前を返す
//     例: weekdayLabel("wed") → "水"
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// 曜日表 WEEKDAY_LABELS から keyof と typeof で項目名を取り出した型 ScheduleDay も export し、
// weekReport の引数の Record で使ってください。weekReport は function で宣言します。
// weekReport(schedule: Partial<Record<ScheduleDay, string[]>>, include: (event: string) => boolean): string[]
// 指定された曜日の予定を絞り、残りがある日だけを月曜から順に「曜日: 予定、予定」の形で返します。
// weekdayLabel を使います。
// 例　weekReport({fri:["空"],wed:["予備"],mon:["朝","昼","予備"]},s=>s!=="予備") → ["月: 朝、昼","金: 空"]
//
// 復習　問8、問16、問17、07章Q01問19、07章Q02問3、07章Q03問10

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri";

// ここに WEEKDAY_LABELS と関数 weekdayLabel を書く
