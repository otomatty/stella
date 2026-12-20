import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["measures"],
  "ordered": true,
  "hint": "検索の対象、索引の列の並びと方向を確認しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          [
            {
              "names": ["reading_id","measured_on","val"],
              "types": ["数値","日付","数値"],
              "rows": [
                ["12","2026-04-30","90"],
                ["11","2026-04-01","100"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の measures を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM measures",
            "result": {
              "names": ["reading_id","sensor_id","measured_on","val"],
              "types": ["数値","数値","日付","数値"],
              "rows": [
                ["11","4","2026-04-01","100"],
                ["12","4","2026-04-30","90"],
                ["10","3","2026-04-30","80"]
              ]
            }
          },
          {
            "label": "指定した索引の名前、列の順番、向きと種類を確認しましょう。",
            "sql": "SELECT am.amname::text, i.indisunique, i.indkey::text, i.indoption::text, i.indnkeyatts, i.indisvalid, i.indpred IS NULL AS all_rows FROM pg_index i JOIN pg_class x ON x.oid = i.indexrelid JOIN pg_am am ON am.oid=x.relam WHERE i.indrelid = 'measures'::regclass AND x.relname = 'sensor_day'",
            "result": {
              "names": ["amname","indisunique","indkey","indoption","indnkeyatts","indisvalid","all_rows"],
              "types": ["文字列","真偽値","文字列","文字列","数値","真偽値","真偽値"],
              "rows": [
                ["btree","false","2 3 1","0 3 0","3","true","true"]
              ]
            }
          }
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "checks": {
        "outputs": [
          [
            {
              "names": ["reading_id","measured_on","val"],
              "types": ["数値","日付","数値"],
              "rows": [
                ["21","2026-05-01","17"],
                ["19","2026-04-12","16"],
                ["22","2026-04-12","18"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の measures を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM measures",
            "result": {
              "names": ["reading_id","sensor_id","measured_on","val"],
              "types": ["数値","数値","日付","数値"],
              "rows": [
                ["27","3","2026-04-30","30"],
                ["21","4","2026-05-01","17"],
                ["22","4","2026-04-12","18"],
                ["19","4","2026-04-12","16"]
              ]
            }
          },
          {
            "label": "指定した索引の名前、列の順番、向きと種類を確認しましょう。",
            "sql": "SELECT am.amname::text, i.indisunique, i.indkey::text, i.indoption::text, i.indnkeyatts, i.indisvalid, i.indpred IS NULL AS all_rows FROM pg_index i JOIN pg_class x ON x.oid = i.indexrelid JOIN pg_am am ON am.oid=x.relam WHERE i.indrelid = 'measures'::regclass AND x.relname = 'sensor_day'",
            "result": {
              "names": ["amname","indisunique","indkey","indoption","indnkeyatts","indisvalid","all_rows"],
              "types": ["文字列","真偽値","文字列","文字列","数値","真偽値","真偽値"],
              "rows": [
                ["btree","false","2 3 1","0 3 0","3","true","true"]
              ]
            }
          }
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "checks": {
        "outputs": [
          [
            {
              "names": ["reading_id","measured_on","val"],
              "types": ["数値","日付","数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の measures を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM measures",
            "result": {
              "names": ["reading_id","sensor_id","measured_on","val"],
              "types": ["数値","数値","日付","数値"],
              "rows": []
            }
          },
          {
            "label": "指定した索引の名前、列の順番、向きと種類を確認しましょう。",
            "sql": "SELECT am.amname::text, i.indisunique, i.indkey::text, i.indoption::text, i.indnkeyatts, i.indisvalid, i.indpred IS NULL AS all_rows FROM pg_index i JOIN pg_class x ON x.oid = i.indexrelid JOIN pg_am am ON am.oid=x.relam WHERE i.indrelid = 'measures'::regclass AND x.relname = 'sensor_day'",
            "result": {
              "names": ["amname","indisunique","indkey","indoption","indnkeyatts","indisvalid","all_rows"],
              "types": ["文字列","真偽値","文字列","文字列","数値","真偽値","真偽値"],
              "rows": [
                ["btree","false","2 3 1","0 3 0","3","true","true"]
              ]
            }
          }
        ]
      }
    }
  ],
  "change": {
    "plan": true
  }
});
