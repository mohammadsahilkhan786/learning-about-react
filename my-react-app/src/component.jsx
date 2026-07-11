import { useState } from "react";

function Comp(){
    const [count,setCount]=useState(0)
    return(
        <>
        <div>
            <h1>hello learner!</h1>
        <button onClick={()=>setCount(count+1)}>Count!{count}</button>
        </div>
        </>
    )
}
export default Comp;