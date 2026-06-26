interface Props {
  nombre?: string;
  edad: number;
} 

const Componente1 = ({  nombre ,  edad }: Props) => {
  return (
    <>
      <h1>Nombre: {nombre}</h1>
      <h1>Edad: {edad}</h1>
    </>
  );
};

export default Componente1;