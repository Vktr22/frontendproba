const API_URL = "http://127.0.0.1:8000/api";

export async function getKategoriak() {
  const res = await fetch(`${API_URL}/kategoriak`);
  return res.json();
}

export async function getReceptek() {
  const res = await fetch(`${API_URL}/receptek`);
  return res.json();
}

export async function getReceptekKategoriaval(katId) {
  const res = await fetch(`${API_URL}/receptek/kategoria/${katId}`);
  return res.json();
}