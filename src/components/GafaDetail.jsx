import { useParams, useLocation } from "react-router-dom";
import ComentarioCard from "./ComentarioCard";
import CommentForm from "./CommentForm";
import { FaRegCommentDots } from "react-icons/fa";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext";

const GafaDetail = () => {
  // obtenemos el idgafa de la propia URL
  const { idgafa } = useParams();
  // obtenemos el objeto gafa y el objeto marca del state
  const { state: { gafa, marca } = {} } = useLocation();
  // necesitamos el usuario del contexto
  // para saber si mostrar el icono de nuevo comentario
  //
  // y del contexto además isNewComment y setIsNewComment
  // para manejar la recarga de comentarios
  const { usuario, isNewComment, setIsNewComment } = useContext(UserContext);
  // para abrir o no la modal nuevo comentario
  const [showNewComment, setShowNewComment] = useState(false);
  // las tres variables de estado para gestionar la petición
  const [data, setData] = useState({ comentarios: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Obtenemos los comentarios de la gafa
  // Lo he implementado aquí en lugar de usar el hook useFetch
  // para poder refrescar la lista de comentarios cuando se añade uno nuevo
  useEffect(() => {
    fetch(
      `http://www.ies-azarquiel.es/paco/apigafas/gafa/${idgafa}/comentarios`
    )
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setData(data);
        console.log(data);
      })
      .catch((error) => {
        setError(error);
      })
      .finally(() => {
        setLoading(false);
      });
    // Muy importante:
    // Cambiar isNewComment es false
    // para que cuando metamos otro, se ponga en true
    // y vuelva a entrar en este useEffect
    setIsNewComment(false);
  }, [isNewComment]);

  if (error) return <div className="p-5">Sorry: {error.message}</div>;

  return (
    <div>
      {!loading && (
        <div>
          <div className="row m-0 p-4">
            <div className="col-5 m-0">
              <img
                className="card-img-top"
                src={`http://www.ies-azarquiel.es/paco/apigafas/img/gafas/${gafa.imagen}`}
                alt="Title"
              />
            </div>
            <div className="col-7 m-0 bg-light p-5 row align-content-between">
              <p className="text-end">
                <img
                  className="img-fluid w-25"
                  src={`http://www.ies-azarquiel.es/paco/apigafas/img/marcas/${marca.imagen}`}
                  alt="Title"
                />
              </p>
              <h4 className="m-0 py-2 text-end text-danger fs-2">
                {gafa.nombre}
              </h4>
              <p className="m-0 p-2 text-dark text-end fs-4">{gafa.precio} €</p>
            </div>
          </div>
          <div className="row justify-content-center px-4 pt-4">
            {data.comentarios.map((comentario) => (
              <ComentarioCard key={comentario.id} comentario={comentario} />
            ))}
          </div>
          {/* controlo si sale icono de comentar con usuario del contexto
               en vez de con isAuthenticated porque necesito el id de usuario 
               para darselo al nuevo comentario.
               Si hay usuario sale el icono, y si hacen click se abre la modal
               que tiene dentro CommentForm que necesita el idusuario e idgafa
               y se los pasamos a este componente en su props */}

          {usuario && (
            <div className="position-fixed top-0 start-50 translate-middle-x z-1 display-1">
              <FaRegCommentDots onClick={() => setShowNewComment(true)} />
            </div>
          )}
        </div>
      )}

      {/* modal de nuevo comentario */}
      {showNewComment && (
        // ponemos un fondo oscuro semi-transparente que cubre toda la pantalla
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ background: "rgba(0,0,0,0.5)", zIndex: 10 }}
          onMouseDown={() => setShowNewComment(false)} // cerrar al hacer clic fuera de la modal
        >
          {/* Contenido del modal */}
          <div
            className="bg-white rounded p-4"
            style={{ width: 360, maxWidth: "95%" }}
            onMouseDown={(e) => e.stopPropagation()} // evitar cerrar al hacer clic dentro de la modal pues pasaría el evento al fondo
          >
            <CommentForm
              onClose={() => setShowNewComment(false)}
              idusuario={usuario.id}
              idgafa={idgafa}
            />
          </div>
        </div>
      )}
    </div>
  );
};
export default GafaDetail;
