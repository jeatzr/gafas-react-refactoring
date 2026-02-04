import React from "react";
const ComentarioCard = ({ comentario }) => {
    return (
        <div class="col-lg-6 mb-4 d-flex ">
            <div class="card flex-fill">
                <div class="card-body bg-light text-dark p-5 shadow">
                    <p class="card-text position-absolute top-0 end-0 p-2 fs-5 text-secondary">{comentario.fecha}</p>
                    <p class="card-text text-center fs-4 text-danger">{comentario.comentario}</p>
                    <p class="card-text position-absolute bottom-0 end-0 p-2 fs-5 text-secondary">{comentario.nick}</p>
                </div>
            </div>
        </div>
    );
};
export default ComentarioCard;
