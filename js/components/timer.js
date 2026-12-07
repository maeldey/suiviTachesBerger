import { toTimeStr } from "../utils/date-time.js";

export function createTimer({ startInput, endInput, display, startButton, stopButton }) {
  let intervalId = null;
  let startedAt = null;

  function updateDisplay() {
    const elapsed = Math.floor((Date.now() - startedAt.getTime()) / 1000);
    const hours = String(Math.floor(elapsed / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
    const seconds = String(elapsed % 60).padStart(2, "0");
    display.textContent = `${hours}:${minutes}:${seconds}`;
  }

  function start() {
    if (intervalId !== null) return;

    startedAt = new Date();
    startInput.value = toTimeStr(startedAt);
    startButton.style.opacity = ".4";
    startButton.disabled = true;
    stopButton.disabled = false;
    stopButton.classList.add("visible");
    display.classList.add("running");
    updateDisplay();
    intervalId = window.setInterval(updateDisplay, 1000);
  }

  function stop() {
    if (intervalId === null) return;

    window.clearInterval(intervalId);
    intervalId = null;
    endInput.value = toTimeStr(new Date());
    startButton.style.opacity = "1";
    startButton.disabled = false;
    stopButton.disabled = true;
    stopButton.classList.remove("visible");
    display.classList.remove("running");
  }

  startButton.addEventListener("click", start);
  stopButton.addEventListener("click", stop);
}
