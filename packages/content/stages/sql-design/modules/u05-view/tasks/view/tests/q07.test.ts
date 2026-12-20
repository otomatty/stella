import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["cars"],
  "ordered": false,
  "hint": "必要な列と、元の表が変わった後の出力を見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          []
        ],
        "observations": [
          {
            "label": "処理後の cars を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM cars",
            "result": {
              "names": ["car_id","model","cost","state"],
              "types": ["数値","文字列","数値","文字列"],
              "rows": [
                ["1","小型","200000","空き"],
                ["4","大型","120000","利用中"]
              ]
            }
          },
          {
            "label": "指定された名前で通常のビューを作成します。",
            "sql": "SELECT relkind::text FROM pg_class WHERE oid='free_cars'::regclass",
            "result": {
              "names": ["relkind"],
              "types": ["文字列"],
              "rows": [
                ["v"]
              ]
            }
          },
          {
            "label": "ビューの列、行の範囲、値を確認しましょう。",
            "sql": "SELECT * FROM free_cars",
            "result": {
              "names": ["car_id","model"],
              "types": ["数値","文字列"],
              "rows": [
                ["1","小型"]
              ]
            }
          },
          {
            "label": "元の表の変更後もビューの出力を確かめます。",
            "sql": "INSERT INTO cars VALUES(901,'中型',170000,'空き'); SELECT * FROM free_cars",
            "result": {
              "names": ["car_id","model"],
              "types": ["数値","文字列"],
              "rows": [
                ["1","小型"],
                ["901","中型"]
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
          []
        ],
        "observations": [
          {
            "label": "処理後の cars を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM cars",
            "result": {
              "names": ["car_id","model","cost","state"],
              "types": ["数値","文字列","数値","文字列"],
              "rows": [
                ["23","中型","980000","点検"],
                ["7","小型","100000","空き"],
                ["24","小型","500000","空き"]
              ]
            }
          },
          {
            "label": "指定された名前で通常のビューを作成します。",
            "sql": "SELECT relkind::text FROM pg_class WHERE oid='free_cars'::regclass",
            "result": {
              "names": ["relkind"],
              "types": ["文字列"],
              "rows": [
                ["v"]
              ]
            }
          },
          {
            "label": "ビューの列、行の範囲、値を確認しましょう。",
            "sql": "SELECT * FROM free_cars",
            "result": {
              "names": ["car_id","model"],
              "types": ["数値","文字列"],
              "rows": [
                ["7","小型"],
                ["24","小型"]
              ]
            }
          },
          {
            "label": "元の表の変更後もビューの出力を確かめます。",
            "sql": "INSERT INTO cars VALUES(901,'中型',170000,'空き'); SELECT * FROM free_cars",
            "result": {
              "names": ["car_id","model"],
              "types": ["数値","文字列"],
              "rows": [
                ["7","小型"],
                ["24","小型"],
                ["901","中型"]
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
          []
        ],
        "observations": [
          {
            "label": "処理後の cars を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM cars",
            "result": {
              "names": ["car_id","model","cost","state"],
              "types": ["数値","文字列","数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "指定された名前で通常のビューを作成します。",
            "sql": "SELECT relkind::text FROM pg_class WHERE oid='free_cars'::regclass",
            "result": {
              "names": ["relkind"],
              "types": ["文字列"],
              "rows": [
                ["v"]
              ]
            }
          },
          {
            "label": "ビューの列、行の範囲、値を確認しましょう。",
            "sql": "SELECT * FROM free_cars",
            "result": {
              "names": ["car_id","model"],
              "types": ["数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "元の表の変更後もビューの出力を確かめます。",
            "sql": "INSERT INTO cars VALUES(901,'中型',170000,'空き'); SELECT * FROM free_cars",
            "result": {
              "names": ["car_id","model"],
              "types": ["数値","文字列"],
              "rows": [
                ["901","中型"]
              ]
            }
          }
        ]
      }
    }
  ],
  "change": {}
});
