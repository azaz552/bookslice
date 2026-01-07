export const fetchBooksApi = async () => {
  const res = await fetch("http://localhost:3000/books");
  if (!res.ok) throw new Error("Erreur fetch API");
  const data = await res.json();
  return data;
};
