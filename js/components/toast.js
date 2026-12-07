export function createToast(element) {
  let timeoutId;

  return function showToast(message, type = "") {
    window.clearTimeout(timeoutId);
    element.textContent = message;
    element.className = `toast ${type}`.trim();
    void element.offsetWidth;
    element.classList.add("show");
    timeoutId = window.setTimeout(() => element.classList.remove("show"), 3200);
  };
}
