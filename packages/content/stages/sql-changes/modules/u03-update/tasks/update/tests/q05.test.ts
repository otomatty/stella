import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["jobs"],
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
              "names": ["job_id","state"],
              "types": ["数値","文字列"],
              "rows": [
                ["2","作業中"]
              ]
            }
          ],
          [
            {
              "names": ["job_id","state"],
              "types": ["数値","文字列"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の jobs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM jobs",
            "result": {
              "names": ["job_id","asset","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["1","001","完了"],
                ["3","044","作業中"],
                ["2","032","作業中"]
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
              "names": ["job_id","state"],
              "types": ["数値","文字列"],
              "rows": []
            }
          ],
          [
            {
              "names": ["job_id","state"],
              "types": ["数値","文字列"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の jobs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM jobs",
            "result": {
              "names": ["job_id","asset","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["2","017","保留"],
                ["13","011","待機"],
                ["7","032","待機"]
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
              "names": ["job_id","state"],
              "types": ["数値","文字列"],
              "rows": []
            }
          ],
          [
            {
              "names": ["job_id","state"],
              "types": ["数値","文字列"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の jobs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM jobs",
            "result": {
              "names": ["job_id","asset","state"],
              "types": ["数値","文字列","文字列"],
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
              "names": ["job_id","state"],
              "types": ["数値","文字列"],
              "rows": []
            }
          ],
          [
            {
              "names": ["job_id","state"],
              "types": ["数値","文字列"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の jobs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM jobs",
            "result": {
              "names": ["job_id","asset","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["1","001","完了"],
                ["2","032","完了"],
                ["3","044","作業中"]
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
