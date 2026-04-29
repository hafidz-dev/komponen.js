const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getProvinsi() {
  const res = await fetch(`${API_URL}/provinsi`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil provinsi');
  return res.json();
}

export async function getKabkoByProvinsi(idProvinsi) {
  const res = await fetch(`${API_URL}/kabko/provinsi/${idProvinsi}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Gagal mengambil kabko');
  return res.json();
}

export async function getPeserta() {
  const res = await fetch(`${API_URL}/peserta`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil peserta');
  return res.json();
}

export async function getById(id) {
  const url = `${API_URL}/peserta/${id}`;
  console.log("Menembak URL:", url); // Lihat URL-nya udah bener belum

  const res = await fetch(url, { cache: 'no-store' });
  
  if (!res.ok) {
    // Ini akan kasih tau kita statusnya 404, 500, atau lainnya
    throw new Error(`Gagal ambil data. Status: ${res.status} - ${res.statusText}`);
  }
  
  return res.json();
}

export async function createPeserta(data) {
  const res = await fetch(`${API_URL}/peserta`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Gagal menambah peserta');
  return res.json();
}

export async function updatePeserta(id, data) {
  const res = await fetch(`${API_URL}/peserta/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Gagal mengubah peserta');
  return res.json();
}

export async function deletePeserta(id) {
  const res = await fetch(`${API_URL}/peserta/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Gagal menghapus peserta');
  return res.json();
}