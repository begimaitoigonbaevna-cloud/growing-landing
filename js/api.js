export async function requestJSON(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: не удалось загрузить ${url}`);
  }

  return response.json();
}

export function loadJSON(file) {
  return requestJSON("./data/" + file);
}