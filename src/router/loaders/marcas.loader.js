import { getMarcas } from "../../services/serviceGafas";

export async function marcasLoader() {
  try {
    const marcas = await getMarcas();
    return marcas;
  } catch (err) {
    throw new Response(
      JSON.stringify({ message: "Unable to load marcas. ERR: " + err }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  }
}
