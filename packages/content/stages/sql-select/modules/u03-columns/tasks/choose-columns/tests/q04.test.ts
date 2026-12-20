import { checkSelect } from "./select";

checkSelect(
  "q04",
  {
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
  },
  {
    columns: { customer_id: "integer", order_id: "integer" },
    example: [
      [1, 101],
      [1, 102],
      [2, 103],
      [3, 104],
      [2, 105],
    ],
    other: [
      [4, 232],
      [5, 207],
      [4, 211],
    ],
  },
);
