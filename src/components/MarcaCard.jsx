import React from "react";
import { Link } from "react-router-dom";

const MarcaCard = ({ marca }) => {
    return (
        <div class="col-md-6 col-lg-4 mb-4 d-flex">
            <Link to={`/marca/${marca.id}/gafas`} state={{ marca }}>
                <div class="card flex-fill pb-5">
                    <img class="card-img-top" src={`http://www.ies-azarquiel.es/paco/apigafas/img/marcas/${marca.imagen}`} alt="Title" />
                    <div class="position-absolute bottom-0 w-100">
                        <h4 class="m-0 py-2 bg-secondary text-light text-center">{marca.nombre}</h4>
                    </div>
                </div>
            </Link>
        </div>
    );
};
export default MarcaCard;




