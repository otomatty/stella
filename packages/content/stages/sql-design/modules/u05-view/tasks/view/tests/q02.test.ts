import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["customers"],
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
            "label": "処理後の customers を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM customers",
            "result": {
              "names": ["customer_id","name"],
              "types": ["数値","文字列"],
              "rows": [
                ["1","青木"],
                ["2","井上"],
                ["3","上田"],
                ["4","大野"]
              ]
            }
          },
          {
            "label": "指定された名前で通常のビューを作成します。",
            "sql": "SELECT relkind::text FROM pg_class WHERE oid='audience'::regclass",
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
            "sql": "SELECT * FROM audience",
            "result": {
              "names": ["customer_id","name"],
              "types": ["数値","文字列"],
              "rows": [
                ["1","青木"],
                ["2","井上"],
                ["3","上田"],
                ["4","大野"]
              ]
            }
          },
          {
            "label": "元の表の変更後もビューの出力を確かめます。",
            "sql": "INSERT INTO customers VALUES(901,'橋本'); SELECT * FROM audience",
            "result": {
              "names": ["customer_id","name"],
              "types": ["数値","文字列"],
              "rows": [
                ["1","青木"],
                ["2","井上"],
                ["3","上田"],
                ["4","大野"],
                ["901","橋本"]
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
            "label": "処理後の customers を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM customers",
            "result": {
              "names": ["customer_id","name"],
              "types": ["数値","文字列"],
              "rows": [
                ["9","森"],
                ["2","井上"],
                ["5","青木"],
                ["1","青木"],
                ["6","高井"],
                ["3","新田"],
                ["4","木谷"]
              ]
            }
          },
          {
            "label": "指定された名前で通常のビューを作成します。",
            "sql": "SELECT relkind::text FROM pg_class WHERE oid='audience'::regclass",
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
            "sql": "SELECT * FROM audience",
            "result": {
              "names": ["customer_id","name"],
              "types": ["数値","文字列"],
              "rows": [
                ["9","森"],
                ["2","井上"],
                ["5","青木"],
                ["1","青木"],
                ["6","高井"],
                ["3","新田"],
                ["4","木谷"]
              ]
            }
          },
          {
            "label": "元の表の変更後もビューの出力を確かめます。",
            "sql": "INSERT INTO customers VALUES(901,'橋本'); SELECT * FROM audience",
            "result": {
              "names": ["customer_id","name"],
              "types": ["数値","文字列"],
              "rows": [
                ["9","森"],
                ["2","井上"],
                ["5","青木"],
                ["1","青木"],
                ["6","高井"],
                ["3","新田"],
                ["4","木谷"],
                ["901","橋本"]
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
            "label": "処理後の customers を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM customers",
            "result": {
              "names": ["customer_id","name"],
              "types": ["数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "指定された名前で通常のビューを作成します。",
            "sql": "SELECT relkind::text FROM pg_class WHERE oid='audience'::regclass",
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
            "sql": "SELECT * FROM audience",
            "result": {
              "names": ["customer_id","name"],
              "types": ["数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "元の表の変更後もビューの出力を確かめます。",
            "sql": "INSERT INTO customers VALUES(901,'橋本'); SELECT * FROM audience",
            "result": {
              "names": ["customer_id","name"],
              "types": ["数値","文字列"],
              "rows": [
                ["901","橋本"]
              ]
            }
          }
        ]
      }
    }
  ],
  "change": {}
});
