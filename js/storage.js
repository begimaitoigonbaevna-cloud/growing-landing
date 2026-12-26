export const STORAGE_KEYS = {
  theme: "gl_theme",
  filters: "gl_project_filters",
  favorites: "gl_favorite_projects",
  draft: "gl_contact_draft",
  visits: "gl_session_visits"
};

export function readStorage(storage, key, fallback = null) {
  try {
    const raw = storage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(storage, key, value) {
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(storage, key) {
  try {
    storage.removeItem(key);
  } catch {
    // игнорируем ошибки доступа к хранилищу
  }
}