import { useState} from "react";
function Togglehide(){
    const[display,setDisplay]=useState(true);
    return (
        <>
        <h1>Hello Toggle in react (hide and show)</h1>
        <button onClick={()=>setDisplay(!display)}>toggle!</button>
        {display?<h1>hello sahil </h1>:null}
        </>
    )
}
export default Togglehide;