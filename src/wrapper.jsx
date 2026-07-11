function Wrapper(){
    return(
        <div>
            <h1>This is wrapper component</h1>
            <Wrap><h1>hello everyone</h1></Wrap>
            <Wrap><h1>hello sahil</h1></Wrap>
            <Wrap><h1>hello user</h1></Wrap>
            <Wrap><h1>hello everyone</h1></Wrap>
        </div>
    )
}
export default Wrapper;
function Wrap({children}){
    return(
        <div style={{ 
            color:"red",
            border: "5px solid blue",
            margin:"10px",
            height:"50px",
            width:"300px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
            }}>
            {children}
        </div>
    )
}
