import { useState} from "react";
function Prac(){
    const [showname,setShow]=useState("ramu");
    return (
        <>
        <h1>Show name practice question!</h1>
        {showname && <Student name={showname}/>}
        <button onClick={()=>setShow("sahil khan")}>update!</button>
        </>
    )
}
export default Prac

function Student({name}){
    return(
        <h1>{name}</h1>
    )
}