import { encrypt, decrypt } from "./encryption";

const STORAGE_KEY = "medicare_appointments";

// Save encrypted appointments to localStorage
export const saveToLocalStorage = (appointments) => {
  try {
    const json      = JSON.stringify(appointments);
    const encrypted = encrypt(json);
    localStorage.setItem(STORAGE_KEY, encrypted);
    console.log("[LocalStorage] Saved:", appointments.length, "appointments");
  } catch (err) {
    console.error("[LocalStorage Save Error]", err);
  }
};

// Load and decrypt appointments from localStorage
export const loadFromLocalStorage = () => {
  try {
    const encrypted = localStorage.getItem(STORAGE_KEY);
    if (!encrypted) return [];

    const decrypted = decrypt(encrypted);
    const parsed    = JSON.parse(decrypted);
    console.log("[LocalStorage] Loaded:", parsed.length, "appointments");
    return parsed;
  } catch (err) {
    console.error("[LocalStorage Load Error]", err);
    return [];
  }
};

// Clear localStorage
export const clearLocalStorage = () => {
  localStorage.removeItem(STORAGE_KEY);
  console.log("[LocalStorage] Cleared");
};