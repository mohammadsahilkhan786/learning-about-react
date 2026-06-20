import { useState } from "react";
function Counter() {
  const [count, setCount] = useState(0);
  const increase = () => {
    setCount(count + 1);
  };
  return (
    <>
    <div>
      <h1>increase here!</h1>
      <h1>{count}</h1>
      <Fruit/>
      <button onClick={increase}>Increase!</button>
      {/* or aisa bhi likha skta hai above line ko bina increase function banaye
      <button onClick={()=>setCount(count+1)}>Increase!</button>
       */}
    </div>
    </>
  );
}
function Fruit() {
  const [fruit, setFruit] = useState("apple");
  const fahl = () => {
    setFruit("banana");
  };
  return (
    <div>
      <h1>change fruit name!</h1>
      <h1>{fruit}</h1>
      <button onClick={fahl}>Fruit name!</button>
    </div>
  );
}
export default Counter;
