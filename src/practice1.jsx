import { useState } from "react"

function Input(){
    const [val,setVal]=useState("")
    return(
        <div>
            <h1>Get Input Field Value!</h1>
            <input type="text" placeholder="enter the value" value={val} onChange={(data)=>setVal(data.target.value)}/>
            <p>{val}</p>
            <button onClick={() => setVal("")}>Clear!</button>
        </div>
    )
}
export default Input