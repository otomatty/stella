// 問1 備品貸出フォームの不具合を直す
// `setupEquipment(root)` の備品貸出フォームで、次の 3 つの不具合を直します。
//
// - 空欄のまま送信してから、備品名に「三脚」と入力しても、備品名のエラーが残ります。
// - 有効な入力で送信するとページが再読み込みされ、完了の表示が残りません。
// - 無効な入力のまま送信を繰り返すと、同じエラー文が重なって表示されます。
//
// 備品名は前後の空白を除いて空でなく、人数は 1〜6 の整数なら有効です。
// 有効に直した欄だけエラー文と無効の印を消します。未送信の欄には入力中にエラーを出しません。
// 例: 備品名「三脚」、人数「1」で送信すると「貸出を受け付けました。」と表示します。
// どれかの欄を編集すると、前の完了の表示を消します。

function validateItem(value) {
  return value.trim() ? "" : "備品名を入力してください。";
}

function validatePeople(value) {
  const count = Number(value);
  return Number.isInteger(count) && count >= 1 && count <= 6
    ? ""
    : "人数は1〜6の整数で入力してください。";
}

function showError(input, error, message) {
  if (message) {
    const line = document.createElement("span");
    line.textContent = message;
    error.append(line);
  } else {
    error.textContent = "";
  }
  if (message) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

export function setupEquipment(root) {
  const form = root.querySelector("#equipment");
  const result = root.querySelector("output");
  const fields = [
    ["item", validateItem],
    ["people", validatePeople],
  ].map(([id, validate]) => ({
    input: root.querySelector(`#${id}`),
    error: root.querySelector(`#${id}-error`),
    validate,
  }));

  form.addEventListener("submit", (event) => {
    let valid = true;
    for (const { input, error, validate } of fields) {
      const message = validate(input.value);
      showError(input, error, message);
      if (message) {
        valid = false;
      }
    }
    if (!valid) {
      event.preventDefault();
    }
    result.textContent = valid ? "貸出を受け付けました。" : "";
  });

  form.addEventListener("input", () => {
    result.textContent = "";
  });
}
