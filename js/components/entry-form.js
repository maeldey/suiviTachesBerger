import { clearSelectedTask } from "./task-categories.js";
import { toTimeStr } from "../utils/date-time.js";

const SUBMIT_LABEL = "Enregistrer dans Google Sheets ↗";

export function createEntryForm({ form, taskInput, dateInput, startInput, endInput, notesInput, timerDisplay, categories, submitButton, history, showToast, send }) {
  async function submit(event) {
    event.preventDefault();

    const entry = {
      tache: taskInput.value.trim(),
      date: dateInput.value,
      heure_debut: startInput.value,
      heure_fin: endInput.value,
      notes: notesInput.value.trim()
    };

    if (!entry.tache) {
      showToast("⚠️ Indique une tâche", "error");
      return;
    }
    if (!entry.heure_debut) {
      showToast("⚠️ Heure de début manquante", "error");
      return;
    }
    if (!entry.heure_fin) {
      showToast("⚠️ Heure de fin manquante", "error");
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Envoi en cours…";

    try {
      const result = await send(entry);
      if (result.success) {
        history.add({ ...entry, duree: result.duree });
        showToast(`✅ Enregistré ! Durée : ${result.duree} min`, "success");
        reset();
      } else {
        showToast("❌ Erreur : " + result.error, "error");
      }
    } catch (error) {
      console.error("Échec de l'envoi vers Google Sheets.", error);
      showToast("📵 Hors ligne — données non envoyées", "error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = SUBMIT_LABEL;
    }
  }

  function reset() {
    taskInput.value = "";
    notesInput.value = "";
    startInput.value = toTimeStr(new Date());
    endInput.value = "";
    timerDisplay.textContent = "00:00:00";
    clearSelectedTask(categories);
  }

  form.addEventListener("submit", submit);
}
