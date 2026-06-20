import { useState } from "react";
function Multicondition(){
    const[count,setCount]=useState(0);
    return(<>
        <h1>{count}</h1>
        <h1>multiplecondition</h1>
        {
            count==0?<h1>Condition0</h1>:
            count==1?<h1>Condition1</h1>:
            count==2?<h1>Condition2</h1>:
            count==3?<h1>Condition3</h1>:
            count==4?<h1>Condition4</h1>:
            count==5?<h1>Condition5</h1>:<h1>other condition</h1>
        }
        <button onClick={()=>setCount(count+1)}>Button!</button>
        </>
    )
}
export default Multicondition;