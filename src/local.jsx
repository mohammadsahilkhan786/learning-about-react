import { useEffect, useState } from "react";
function Local(){
    const [count,setCount]=useState(0);

    const profunction=()=>{
        console.log("hello this is compilation");
    }

    useEffect(()=>{
        profunction()},[]
    );
        // profunction() when we write the function call here then when we tape count button with state count update but this function call again and again when always tap count button because this function call rerender but we not want this then we use useEffect for this calling and sideeffect's probleam
    return (
        <div>
            <h1>This is all about useEffect</h1>
            <button onClick={()=>setCount(count+1)}>count:{count}</button>
        </div>
    )
}
export default Local