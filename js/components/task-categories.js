export function createTaskCategories(container, input, tasks) {
  tasks.forEach((task) => {
    const button = document.createElement("button");
    button.className = "cat-chip";
    button.type = "button";
    button.textContent = task;
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
      container.querySelectorAll(".cat-chip").forEach((chip) => {
        chip.classList.remove("active");
        chip.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      input.value = task;
    });

    container.appendChild(button);
  });
}

export function clearSelectedTask(container) {
  container.querySelectorAll(".cat-chip").forEach((chip) => {
    chip.classList.remove("active");
    chip.setAttribute("aria-pressed", "false");
  });
}
