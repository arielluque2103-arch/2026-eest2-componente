import Mapeo from "./Mapeo.jsx";
import Componente from "./Componente.tsx";
export const App = () => {
  return (
    <>
      <Componente 
      nombre ="pepe"
      edad ={"30"}
      escuela="E.E.S.T"
      />
      <Mapeo/>
    </>
  );
};
