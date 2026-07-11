import { useRef } from "react"

function Ref(){
    const refhandler=useRef();
    const refcontrol=()=>{
        console.log(refhandler);
        refhandler.current.focus();
        refhandler.current.placeholder="enter the password";
        refhandler.current.style.color="red"
        refhandler.current.button="hello"
    }
    return(
        <>
        <h1>All About useRef Hook</h1>
        <input ref={refhandler} type="text" placeholder="enter name !" />
        <button onClick={refcontrol}>focus!</button>

        </>
    )
}
export default Ref