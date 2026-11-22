// Progressive enhancement: contacts and links remain available without JavaScript.
const status = document.querySelector(".copy-status");

if (navigator.clipboard && window.isSecureContext && status) {
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        status.textContent = button.dataset.copyLabel + "已复制：" + button.dataset.copy;
      } catch {
        status.textContent = "复制未成功，请长按或选中上方号码手动复制。";
      }
    });
  });
}
