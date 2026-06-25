interface Props {
    nombre:string;
    edad:number;
}
const Componente =({nombre ,edad }:Props)=>{
    return(
        <>
        <h1>NOMBRE:{nombre}</h1>
        <h1>EDAD:{edad}</h1>
        </>
    );

} ;
export default Componente