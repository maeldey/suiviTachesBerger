import { SCRIPT_URL } from "../config.js";

export async function sendEntry(entry) {
  const response = await fetch(SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify(entry)
  });

  return response.json();
}
