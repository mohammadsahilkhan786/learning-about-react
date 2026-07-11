import { useState } from "react"

function Checkbox(){
    const [check,setCheck]=useState([]);

    const handleChange=(event)=>{
        const value=event.target.value;
        const isChecked=event.target.checked;
        if(isChecked){
            setCheck([...check,value])
        }
        else{
            setCheck(check.filter((item)=>item!==value))
        }
    }
    return(
        <div>
            <h1>learn about handle checkbox</h1>
            <label >
                <input type="checkbox" value="JAVA" onChange={handleChange} />JAVA 
            </label>
                <br /> <br />
            <label>
                <input type="checkbox"  value="CN"  onChange={handleChange} />CN 
            </label>
             <br /> <br />
            <label>
                <input type="checkbox" value="OS"  onChange={handleChange}/>OS
            </label>
            <br /> <br />
            <label>
                <input type="checkbox" value="PHP"  onChange={handleChange}/>PHP
            </label>
            <br /> <br />
            <h1>{check.join(", ")}</h1>
        </div>
    )
}
export default Checkbox