interface Props {
    nombre:string;
    edad:number;
    escuela:string;
}
const Componente =({nombre ,edad,escuela }:Props)=>{
    return(
        <>
        <h1>NOMBRE:{nombre}</h1>
        <h1>EDAD:{edad}</h1>
        <h1>ESCUELITA:{escuela}</h1>
        </>
    );

} ;
export default Componente