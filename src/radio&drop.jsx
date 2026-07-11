import { useState } from "react"

function Dp(){
    const [solve,setSolve]=useState()
    const dandp=(event)=>{
       const value=event.target.value;
        setSolve(value);
    }

    const [city,setCity]=useState()
    const scity=(data)=>{
       const value=event.target.value;
        setCity(value);
    }
    return(
        
        <div>
            <h1>learn about DROPDOWN and RAdio1</h1>
            <h1>Select your gender : {solve}</h1>
            <label>
            <input type="radio" name="gender" value="male" onChange={dandp}/>male
            </label>
            <label>
            <input type="radio" name="gender" value="female" onChange={dandp}/>female
            </label>
               <br /><br /><br />   
            <h1>Select your city:{city}</h1> 
            <select value={city} onChange={scity}>
                <option value="">Select City</option>
                <option value="noida">Noida</option>
                <option value="delhi">Delhi</option>
                <option value="gurugram">Gurugram</option>
            </select>
        </div>
    )
}
export default Dp