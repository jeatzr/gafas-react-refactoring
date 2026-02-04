const URLBASE = "http://www.ies-azarquiel.es/paco/apigafas";

// La función se puede hacer con hooks o sin ellos.

export async function addComment(idusuario, idgafa, comentario) {
  // creamos un objeto comentario con los datos que nos vienen sueltos
  const comentarioObj = {
    usuario: idusuario,
    gafa: idgafa,
    fecha: new Date(),
    comentario: comentario,
  };
  const response = await fetch(`${URLBASE}/gafa/${idgafa}/comentario`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(comentarioObj),
  });
  if (!response.ok) throw new Error("Error al añadir el comentario");
  const data = await response.json();
  return data;
}
