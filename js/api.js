export async function loadJSON(file) {
  const response = await fetch(file);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} при загрузке ${file}`);
  }
  return response.json();
}

export async function requestJSON(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} для ${url}`);
  }
  if (response.status === 204) {
    return null;
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}