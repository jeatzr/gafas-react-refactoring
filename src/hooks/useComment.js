import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

export function useComment() {
    const { setIsNewComment } = useContext(UserContext);

    const addComment = async (idusuario, idgafa, comentario) => {
        // creamos un objeto comentario con los datos que nos vienen sueltos
        const comentarioObj = { "usuario": idusuario, "gafa": idgafa, "fecha": new Date(), "comentario": comentario }
        const response = await fetch(`http://www.ies-azarquiel.es/paco/apigafas/gafa/${idgafa}/comentario`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(comentarioObj),
        });
        if (!response.ok) throw new Error('Error al añadir el comentario');
        const data = await response.json();
        // Indicamos en context nuevo comentario para posterior recarga
        setIsNewComment(true); 
        return data;
    };

    return { addComment };
};