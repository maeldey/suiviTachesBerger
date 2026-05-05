const SHEET_NAME = "Saisies";

const HEADERS = ["Date", "Tâche", "Début", "Fin", "Durée (min)", "Notes"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);

    // Créer les en-têtes si la feuille est vide
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length)
        .setFontWeight("bold")
        .setBackground("#4a7c59")
        .setFontColor("#ffffff");
      sheet.setFrozenRows(1);
    }

    const data = JSON.parse(e.postData.contents);

    // Calcul de la durée en minutes
    const debut = new Date(`${data.date}T${data.heure_debut}`);
    const fin   = new Date(`${data.date}T${data.heure_fin}`);
    let duree = Math.round((fin - debut) / 60000);
    if (duree < 0) duree += 1440; // gestion passage minuit

    sheet.appendRow([
      data.date,
      data.tache,
      data.heure_debut,
      data.heure_fin,
      duree,
      data.notes || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, duree }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Fonction utilitaire pour tester depuis l'éditeur
function doGet(e) {
  return ContentService
    .createTextOutput("✅ Le script est bien déployé et opérationnel.")
    .setMimeType(ContentService.MimeType.TEXT);
}
