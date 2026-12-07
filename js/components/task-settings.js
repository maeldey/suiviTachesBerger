import { DEFAULT_TASKS } from "../config.js";

const STORAGE_KEY = "berger_tasks";

export function createTaskSettings({ list, categories, form, input, showToast }) {
  let tasks = loadTasks();

  function loadTasks() {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      if (savedTasks === null) return [...DEFAULT_TASKS];

      const parsedTasks = JSON.parse(savedTasks);
      if (!Array.isArray(parsedTasks) || parsedTasks.some((task) => typeof task !== "string" || !task.trim())) {
        throw new TypeError("Le contenu doit être une liste de tâches non vides.");
      }

      return parsedTasks;
    } catch (error) {
      console.error("Impossible de charger les tâches personnalisées.", error);
      showToast("Liste des tâches illisible ; les tâches par défaut sont utilisées.", "error");
      return [...DEFAULT_TASKS];
    }
  }

  function render() {
    categories.render(tasks);
    list.replaceChildren(...tasks.map((task) => {
      const item = document.createElement("li");
      item.className = "task-settings-item";

      const name = document.createElement("span");
      name.textContent = task;

      const removeButton = document.createElement("button");
      removeButton.className = "task-remove";
      removeButton.type = "button";
      removeButton.textContent = "Supprimer";
      removeButton.setAttribute("aria-label", `Supprimer ${task}`);
      removeButton.addEventListener("click", () => updateTasks(tasks.filter((current) => current !== task)));

      item.append(name, removeButton);
      return item;
    }));
  }

  function updateTasks(updatedTasks) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
    } catch (error) {
      console.error("Impossible d'enregistrer les tâches personnalisées.", error);
      showToast("Impossible d'enregistrer les tâches dans ce navigateur.", "error");
      return;
    }

    tasks = updatedTasks;
    render();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const task = input.value.trim();

    if (!task) return;
    if (tasks.some((existingTask) => existingTask.toLocaleLowerCase() === task.toLocaleLowerCase())) {
      showToast("Cette tâche existe déjà.", "error");
      return;
    }

    updateTasks([...tasks, task]);
    input.value = "";
    input.focus();
  });

  render();
}
