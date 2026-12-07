import { createEntryForm } from "./components/entry-form.js";
import { createHistory } from "./components/history.js";
import { createTaskCategories } from "./components/task-categories.js";
import { createTaskSettings } from "./components/task-settings.js";
import { createTimer } from "./components/timer.js";
import { createToast } from "./components/toast.js";
import { createSidebar } from "./components/sidebar.js";
import { toDateStr, toTimeStr } from "./utils/date-time.js";
import { sendEntry } from "./services/google-sheets.js";

const elements = {
  dateHeader: document.getElementById("date-header"),
  date: document.getElementById("date"),
  task: document.getElementById("tache"),
  categories: document.getElementById("cat-chips"),
  taskList: document.getElementById("task-settings-list"),
  taskForm: document.getElementById("task-form"),
  newTask: document.getElementById("new-task"),
  sidebar: document.getElementById("task-sidebar"),
  sidebarToggle: document.getElementById("sidebar-toggle"),
  sidebarClose: document.getElementById("sidebar-close"),
  sidebarBackdrop: document.getElementById("sidebar-backdrop"),
  start: document.getElementById("heure_debut"),
  end: document.getElementById("heure_fin"),
  timerDisplay: document.getElementById("timer-display"),
  notes: document.getElementById("notes"),
  form: document.getElementById("entry-form"),
  submit: document.getElementById("btn-submit"),
  historyList: document.getElementById("history-list"),
  export: document.getElementById("btn-export"),
  toast: document.getElementById("toast")
};

const now = new Date();
elements.dateHeader.textContent = now.toLocaleDateString("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
});
elements.date.value = toDateStr(now);
elements.start.value = toTimeStr(now);

const categories = createTaskCategories(elements.categories, elements.task);
const showToast = createToast(elements.toast);
createTaskSettings({
  list: elements.taskList,
  categories,
  form: elements.taskForm,
  input: elements.newTask,
  showToast
});
createSidebar({
  toggle: elements.sidebarToggle,
  panel: elements.sidebar,
  closeButton: elements.sidebarClose,
  backdrop: elements.sidebarBackdrop
});
createTimer({
  startInput: elements.start,
  endInput: elements.end,
  display: elements.timerDisplay,
  startButton: document.getElementById("btn-start"),
  stopButton: document.getElementById("btn-stop")
});

const history = createHistory(elements.historyList);

createEntryForm({
  form: elements.form,
  taskInput: elements.task,
  dateInput: elements.date,
  startInput: elements.start,
  endInput: elements.end,
  notesInput: elements.notes,
  timerDisplay: elements.timerDisplay,
  categories: elements.categories,
  submitButton: elements.submit,
  history,
  showToast,
  send: sendEntry
});

elements.export.addEventListener("click", () => {
  if (!history.exportCsv()) showToast("Aucune donnée à exporter", "error");
});
