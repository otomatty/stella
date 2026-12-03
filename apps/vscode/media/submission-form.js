(() => {
  const vscode = acquireVsCodeApi();
  const form = document.getElementById("submission-form");
  const status = document.getElementById("form-status");
  const explanation = document.getElementById("explanation");
  const previous = vscode.getState();
  if (typeof previous?.explanation === "string") explanation.value = previous.explanation;
  function send(action) {
    const draft = { explanation: explanation.value };
    vscode.setState(draft);
    vscode.postMessage({ token: document.body.dataset.token, action, draft });
  }
  form.addEventListener("input", () => {
    status.textContent = "下書きを保存しています…";
    status.className = "";
    send("change");
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    send("submit");
  });
  document.getElementById("save-draft").addEventListener("click", () => send("save"));
  window.addEventListener("message", (event) => {
    const message = event.data;
    if (message.kind === "busy" || message.kind === "idle" || message.kind === "error") {
      for (const control of form.querySelectorAll("button, textarea, input"))
        control.disabled = message.kind === "busy";
    }
    if (message.kind === "busy") status.textContent = "送信しています…";
    if (message.kind === "saved") status.textContent = "下書きを保存しました";
    if (message.kind === "error") {
      status.textContent = message.message;
      status.className = "error";
    }
  });
})();
