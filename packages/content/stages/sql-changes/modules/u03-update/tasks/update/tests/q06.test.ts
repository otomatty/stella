import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["stockroom"],
  "ordered": false,
  "hint": "元の状態が違うときは更新を行わず、変更した行だけを返しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          [
            {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["1","005","5"]
              ]
            }
          ],
          [
            {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": []
            }
          ]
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
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": []
            }
          ],
          [
            {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": []
            }
          ]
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
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": []
            }
          ],
          [
            {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": []
            }
          ]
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
          }
        ]
      }
    },
    {
      "key": "already",
      "title": "処理済み、または別の状態なら変更しない",
      "checks": {
        "outputs": [
          [
            {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": []
            }
          ],
          [
            {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": []
            }
          ]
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
          }
        ]
      }
    }
  ],
  "change": {
    "twice": true
  }
});
