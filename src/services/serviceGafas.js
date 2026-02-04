const URLBASE = "http://www.ies-azarquiel.es/paco/apigafas";

export async function getMarcas() {
  const response = await fetch(URLBASE + "/marcas");
  if (!response.ok) {
    throw new Error("Error fetching marcas");
  }
  return response.json();
}
