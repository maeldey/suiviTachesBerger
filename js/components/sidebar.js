export function createSidebar({ toggle, panel, closeButton, backdrop }) {
  function setOpen(isOpen) {
    panel.hidden = !isOpen;
    backdrop.hidden = !isOpen;
    toggle.setAttribute("aria-expanded", String(isOpen));
  }

  toggle.addEventListener("click", () => setOpen(panel.hidden));
  closeButton.addEventListener("click", () => setOpen(false));
  backdrop.addEventListener("click", () => setOpen(false));
}
