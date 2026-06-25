const KEY = "trucker_historial";

export function getHistorial() {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch { return []; }
}

export function saveRoute(entry) {
  const hist = getHistorial();
  hist.unshift({ id: Date.now(), fecha: new Date().toLocaleDateString("es-US"), ...entry });
  if (hist.length > 30) hist.splice(30);
  localStorage.setItem(KEY, JSON.stringify(hist));
}

export function deleteRoute(id) {
  const hist = getHistorial().filter(r => r.id !== id);
  localStorage.setItem(KEY, JSON.stringify(hist));
}

export function clearHistorial() {
  localStorage.removeItem(KEY);
}
