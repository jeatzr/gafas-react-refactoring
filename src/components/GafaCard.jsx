import React from "react";
import { Link } from "react-router-dom";

const GafaCard = ({ gafa, marca }) => {
    return (
        <div class="col-md-6 col-lg-4 mb-4 d-flex">
            <Link to={`/gafa/${gafa.id}`} state={{ gafa, marca }}>
                <div class="card flex-fill pb-5">
                    <img class="card-img-top" src={`http://www.ies-azarquiel.es/paco/apigafas/img/gafas/${gafa.imagen}`} alt="Title" />
                    <div class="position-absolute bottom-0 w-100">
                        <h4 class="m-0 py-2 bg-secondary text-light text-center">{gafa.nombre}</h4>
                    </div>
                    <div class="position-absolute top-0 w-100">
                        <p class="m-0 p-2 text-dark text-end fs-5">{gafa.precio} €</p>
                    </div>
                </div>
            </Link>
        </div>
    );
};
export default GafaCard;




