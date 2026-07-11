function Reuse({data}){
    return (
        <div style={{borderRadius:"10px",border:"2px solid blue",padding:"2px",margin:"10px"}}>
            <h1>Name:  <span style={{color:"green"}}>  {data.name} </span></h1>
            <h1>Age:   <span style={{color:"green"}}>  {data.age}  </span></h1>
            <h1>Email: <span style={{color:"green"}}>  {data.email}</span></h1>
        </div>
    )
}
export default Reuse
// span i only use for style only in this page not any other purpose