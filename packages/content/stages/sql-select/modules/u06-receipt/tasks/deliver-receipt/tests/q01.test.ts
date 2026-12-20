import { checkSelect } from "./select";

checkSelect(
  "q01",
  {
    returns: {
      columns: { return_id: "integer", order_id: "integer", received_on: "date" },
      example: [
        [31, 103, "2026-04-03"],
        [32, 101, "2026-04-04"],
      ],
      other: [
        [95, 211, "2026-05-01"],
        [92, 211, "2026-05-04"],
        [96, 207, "2026-05-01"],
      ],
    },
    orders: {
      columns: { order_id: "integer", customer_id: "integer", amount: "integer", status: "text" },
      example: [
        [101, 1, 3000, "支払済み"],
        [102, 1, 3000, "支払済み"],
        [103, 2, 4500, "支払済み"],
        [104, 3, 8000, "キャンセル"],
        [105, 2, 2800, "支払済み"],
      ],
      other: [
        [232, 4, 5400, "未払い"],
        [207, 5, 0, "支払済み"],
        [211, 4, 5400, "支払済み"],
      ],
    },
  },
  {
    columns: { customer_id: "integer", order_id: "integer", status: "text" },
    example: [
      [1, 101, "支払済み"],
      [1, 102, "支払済み"],
      [2, 103, "支払済み"],
      [3, 104, "キャンセル"],
      [2, 105, "支払済み"],
    ],
    other: [
      [4, 232, "未払い"],
      [5, 207, "支払済み"],
      [4, 211, "支払済み"],
    ],
  },
);
