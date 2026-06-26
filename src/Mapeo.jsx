export const Mapeo = () => {
  const numeros = [1, 2, 3, 4,5,6,7,8];

  const mimapa = numeros.map((p) => p * 1);

  return (
    <>
      {mimapa.map((numeros, p) => (
        <p >
          El índice es {p} y el valor es {numeros}
        </p>
      ))}
    </>
  );
};

export default Mapeo;