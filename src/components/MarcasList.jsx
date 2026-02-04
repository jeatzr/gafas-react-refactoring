import { useLoaderData } from "react-router-dom";
import MarcaCard from "./MarcaCard";

const MarcasList = () => {
  const data = useLoaderData();

  return (
    <div className="row justify-content-center px-4 pt-4">
      {data.marcas.map((marca) => (
        <MarcaCard key={marca.id} marca={marca} />
      ))}
    </div>
  );
};

export default MarcasList;
