import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["stockroom","stock_moves"],
  "ordered": false,
  "hint": "変更したときだけ履歴が1件残り、途中で失敗したら一方だけ残らないか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          [],
          []
        ],
        "observations": [
          {
            "label": "処理後の stockroom を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stockroom",
            "result": {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["2","011","5"],
                ["1","005","5"]
              ]
            }
          },
          {
            "label": "処理後の stock_moves を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stock_moves",
            "result": {
              "names": ["log_id","slot_id","qty"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["1","2","5"],
                ["20","1","5"]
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
          [],
          []
        ],
        "observations": [
          {
            "label": "処理後の stockroom を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stockroom",
            "result": {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["4","002","9"],
                ["2","004","1"],
                ["1","003","10"]
              ]
            }
          },
          {
            "label": "処理後の stock_moves を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stock_moves",
            "result": {
              "names": ["log_id","slot_id","qty"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["3","4","9"]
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
          [],
          []
        ],
        "observations": [
          {
            "label": "処理後の stockroom を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stockroom",
            "result": {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": []
            }
          },
          {
            "label": "処理後の stock_moves を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stock_moves",
            "result": {
              "names": ["log_id","slot_id","qty"],
              "types": ["数値","数値","数値"],
              "rows": []
            }
          }
        ]
      }
    },
    {
      "key": "already",
      "title": "処理済み、または別の状態なら変更しない",
      "checks": {
        "outputs": [
          [],
          []
        ],
        "observations": [
          {
            "label": "処理後の stockroom を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stockroom",
            "result": {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["1","005","7"],
                ["2","011","5"]
              ]
            }
          },
          {
            "label": "処理後の stock_moves を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stock_moves",
            "result": {
              "names": ["log_id","slot_id","qty"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["1","2","5"]
              ]
            }
          }
        ]
      }
    },
    {
      "key": "failure",
      "title": "途中の記録に失敗したら変更前の値を保つ",
      "checks": {
        "failure": "23514",
        "outputs": [
          []
        ],
        "observations": [
          {
            "label": "処理後の stockroom を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stockroom",
            "result": {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["1","005","0"],
                ["2","011","5"]
              ]
            }
          },
          {
            "label": "処理後の stock_moves を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stock_moves",
            "result": {
              "names": ["log_id","slot_id","qty"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["1","2","5"]
              ]
            }
          }
        ]
      }
    }
  ],
  "change": {
    "twice": true,
    "transaction": "COMMIT"
  }
});
