function Exercise() {
    function called(){
        alert("function called");
    }
    return (
        <>
        <h1>MD SAHIL KHAN TODOS</h1>
        <img 
        height={200}
        width={200}
        src="https://cdn.pixabay.com/photo/2023/08/18/15/02/dog-8198719_1280.jpg" alt="DOG" />
        <ul>
            <li>Invert new traffic lights</li>
            <li>Reherse a movie scene</li>
            <li>Inprove the spectrum technology</li>
        </ul>
        <button onClick={called}>click me</button>
        </>
    )
}
export default Exercise