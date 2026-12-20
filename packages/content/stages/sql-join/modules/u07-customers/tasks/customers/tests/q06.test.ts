import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["customers","orders"],
  "ordered": true,
  "hint": "1回あたりの条件か合計の条件かを見直し、同名の別人も確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","name","orders","total"],
        "types": ["数値","文字列","数値","数値"],
        "rows": [
          ["1","青木","2","6000"],
          ["2","井上","2","7300"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","name","orders","total"],
        "types": ["数値","文字列","数値","数値"],
        "rows": [
          ["1","青木","3","9999"],
          ["5","青木","3","6000"],
          ["9","森","2","8000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","name","orders","total"],
        "types": ["数値","文字列","数値","数値"],
        "rows": []
      }
    },
    {
      "key": "tie",
      "title": "同額の登録順や列が増えても必要な列と順番を保つ",
      "result": {
        "names": ["customer_id","name","orders","total"],
        "types": ["数値","文字列","数値","数値"],
        "rows": [
          ["1","青木","2","6000"],
          ["2","井上","2","7300"]
        ]
      }
    },
    {
      "key": "boundary",
      "title": "3,000円を1円下回るとき、対象が変わる",
      "result": {
        "names": ["customer_id","name","orders","total"],
        "types": ["数値","文字列","数値","数値"],
        "rows": [
          ["2","井上","2","7300"]
        ]
      }
    },
    {
      "key": "end",
      "title": "翌月初の支払いが前月末に移っても境界が正しい",
      "result": {
        "names": ["customer_id","name","orders","total"],
        "types": ["数値","文字列","数値","数値"],
        "rows": [
          ["1","青木","3","10000"],
          ["2","井上","2","7300"]
        ]
      }
    },
    {
      "key": "names",
      "title": "顧客の同姓同名、少額の複数回購入、未購入を区別する",
      "result": {
        "names": ["customer_id","name","orders","total"],
        "types": ["数値","文字列","数値","数値"],
        "rows": [
          ["1","青木","2","6000"],
          ["2","青木","2","7300"],
          ["5","近藤","3","6000"]
        ]
      }
    }
  ]
});
