export async function getWantedList({ page = 1, limit = 20, q = "" } = {}) {
  const params = new URLSearchParams();
  params.append("page", page);
  params.append("limit", limit);
  if (q) params.append("q", q);

  const url = `https://api.fbi.gov/wanted/v1/list?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Error API FBI");

  return await res.json();
}

export async function getWantedDetail(id) {
  const res = await fetch(`https://api.fbi.gov/wanted/v1/list/${id}`);
  if (!res.ok) throw new Error("Error detalle FBI");

  return await res.json();
}
