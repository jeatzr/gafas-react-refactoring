import React from "react";
import { useLocation, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import GafaCard from './GafaCard';
const GafasList = () => {
   const {idmarca} = useParams();
   const {marca} = useLocation().state; 
   const { data, loading, error } = useFetch(`http://www.ies-azarquiel.es/paco/apigafas/marca/${idmarca}/gafas`);
   if (error) return <div className='p-5'>Sorry: {error.message}</div>;
   return (
      !loading  && (
       <div className="row justify-content-center px-4 pt-4">
           {data.gafas.map((gafa) => (
               <GafaCard key={gafa.id} gafa={gafa} marca={marca} />
           ))}
       </div>
   )) 
};
export default GafasList;