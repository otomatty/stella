## ヒント1 方針

round 1 から round 4 までのツール名・入力・結果を並べてください。呼び出し ID は毎回変わります。今回の要求と同じ失敗がどこまで連続しているかは、記録を末尾から読んで確かめられます。今回の応答がターン数の上限に当たるかも、次の照会を許可する前に確かめます。

## ヒント2 手がかりのコード

```js
import { isDeepStrictEqual } from "node:util";

const previousInput = { id: "A-17", detail: "delivery" };
const requestedInput = { detail: "delivery", id: "A-17" };
isDeepStrictEqual(previousInput, requestedInput); // true
```

ツール名と失敗の印も比較します。途中で条件が崩れたら、それより前は数えません。
