const Mapeo =()=>{
    const nums = [1,2,3,4,5,6,7,8];
    const nummapa = nums.map((p) => p*1)
    return (
        <>
        {nummapa.map((nums,p)=>(
           <h1>el numero es:{nums}</h1> 
        ))}
        </>
    );
}
export default Mapeo