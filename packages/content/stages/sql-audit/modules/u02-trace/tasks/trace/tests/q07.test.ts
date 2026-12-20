import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["contracts","stamps"],
  "ordered": true,
  "hint": "結合の前後で同じ番号の行が何件に増えたかを見ましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["contract_id","stamps","extra"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["51","2","10000"],
          ["53","3","14000"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["contract_id","stamps","extra"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["72","3","200"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["contract_id","stamps","extra"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    }
  ]
});
