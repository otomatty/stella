import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["tariffs","sent"],
  "ordered": true,
  "hint": "現在価格を使う列と、購入時の単価を守る列を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          [
            {
              "names": ["shipment_id","applied_fee","current_fee","total"],
              "types": ["数値","数値","数値","数値"],
              "rows": [
                ["1","350","500","700"],
                ["2","400","500","400"],
                ["3","700","800","1400"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の tariffs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM tariffs",
            "result": {
              "names": ["service_id","name","current_fee"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["2","速達","800"],
                ["1","通常","500"]
              ]
            }
          },
          {
            "label": "処理後の sent を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM sent",
            "result": {
              "names": ["shipment_id","service_id","applied_fee","boxes"],
              "types": ["数値","数値","数値","数値"],
              "rows": [
                ["1","1","350","2"],
                ["2","1","400","1"],
                ["3","2","700","2"]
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
              "names": ["shipment_id","applied_fee","current_fee","total"],
              "types": ["数値","数値","数値","数値"],
              "rows": [
                ["7","900","1200","1800"],
                ["9","300","500","600"],
                ["11","400","600","400"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の tariffs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM tariffs",
            "result": {
              "names": ["service_id","name","current_fee"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["2","速達","1200"],
                ["3","書留","600"],
                ["1","通常","500"]
              ]
            }
          },
          {
            "label": "処理後の sent を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM sent",
            "result": {
              "names": ["shipment_id","service_id","applied_fee","boxes"],
              "types": ["数値","数値","数値","数値"],
              "rows": [
                ["11","3","400","1"],
                ["7","2","900","2"],
                ["9","1","300","2"]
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
              "names": ["shipment_id","applied_fee","current_fee","total"],
              "types": ["数値","数値","数値","数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の tariffs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM tariffs",
            "result": {
              "names": ["service_id","name","current_fee"],
              "types": ["数値","文字列","数値"],
              "rows": []
            }
          },
          {
            "label": "処理後の sent を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM sent",
            "result": {
              "names": ["shipment_id","service_id","applied_fee","boxes"],
              "types": ["数値","数値","数値","数値"],
              "rows": []
            }
          }
        ]
      }
    },
    {
      "key": "revised",
      "title": "方法1がすでに450円なら変更せず、別の方法の400円も残す",
      "checks": {
        "outputs": [
          [
            {
              "names": ["shipment_id","applied_fee","current_fee","total"],
              "types": ["数値","数値","数値","数値"],
              "rows": [
                ["1","350","450","700"],
                ["2","400","450","400"],
                ["3","700","400","1400"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の tariffs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM tariffs",
            "result": {
              "names": ["service_id","name","current_fee"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["2","速達","400"],
                ["1","通常","450"]
              ]
            }
          },
          {
            "label": "処理後の sent を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM sent",
            "result": {
              "names": ["shipment_id","service_id","applied_fee","boxes"],
              "types": ["数値","数値","数値","数値"],
              "rows": [
                ["1","1","350","2"],
                ["2","1","400","1"],
                ["3","2","700","2"]
              ]
            }
          }
        ]
      }
    }
  ],
  "change": {
    "transaction": "COMMIT",
    "readAfter": true
  }
});
