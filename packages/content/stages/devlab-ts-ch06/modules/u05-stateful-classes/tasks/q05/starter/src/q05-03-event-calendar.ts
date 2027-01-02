// 問3 予定を日付ごとに登録して取り出す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス EventCalendar
//   条件: 日付ごとの予定は private のフィールドに持つ（名前は自由）
//
// メソッド add
//   引数: date（string）※ 日付
//   引数: title（string）※ 予定の名前
//   戻り値: void
//     date の予定に title を足す
//
// メソッド on
//   引数: date（string）※ 日付
//   戻り値: string[]
//     その日の予定を足した順に並べた配列のコピー。予定がなければ []
//   例:
//     const cal = new EventCalendar();
//     cal.add("2026-12-01", "会議");
//     cal.add("2026-12-01", "勉強会");
//     cal.on("2026-12-01") → ["会議", "勉強会"]
//
// 復習 問1、問2、06章Q02問15

export class EventCalendar {}
