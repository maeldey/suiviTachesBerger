export function createTaskCategories(container, input) {
  function render(tasks) {
    const buttons = tasks.map((task) => {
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

      return button;
    });

    container.replaceChildren(...buttons);
  }

  return { render };
}

export function clearSelectedTask(container) {
  container.querySelectorAll(".cat-chip").forEach((chip) => {
    chip.classList.remove("active");
    chip.setAttribute("aria-pressed", "false");
  });
}
