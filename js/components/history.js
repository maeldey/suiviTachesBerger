import { toDateStr } from "../utils/date-time.js";

const STORAGE_KEY = "berger_hist";

export function createHistory(list) {
  let entries = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

  function render() {
    const today = toDateStr(new Date());
    const todayEntries = entries.filter((entry) => entry.date === today);

    if (todayEntries.length === 0) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "empty-state";
      emptyItem.textContent = "Aucune saisie aujourd'hui";
      list.replaceChildren(emptyItem);
      return;
    }

    const items = todayEntries.map((entry) => {
      const item = document.createElement("li");
      item.className = "history-item";

      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = `${entry.duree} min`;

      const info = document.createElement("div");
      info.className = "h-info";

      const task = document.createElement("strong");
      task.textContent = entry.tache;

      const details = document.createElement("span");
      details.textContent = `${entry.heure_debut} → ${entry.heure_fin}${entry.notes ? ` · ${entry.notes}` : ""}`;

      info.append(task, details);
      item.append(badge, info);
      return item;
    });

    list.replaceChildren(...items);
  }

  function add(entry) {
    entries.unshift(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, 100)));
    entries = entries.slice(0, 100);
    render();
  }

  function exportCsv() {
    if (entries.length === 0) return false;

    const escapeCsv = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
    const header = ["Date", "Tâche", "Début", "Fin", "Durée (min)", "Notes"];
    const rows = entries.map((entry) => [
      entry.date,
      entry.tache,
      entry.heure_debut,
      entry.heure_fin,
      entry.duree,
      entry.notes || ""
    ]);
    const csv = [header, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "suivi_berger.csv";
    link.click();
    URL.revokeObjectURL(url);
    return true;
  }

  render();
  return { add, exportCsv };
}
