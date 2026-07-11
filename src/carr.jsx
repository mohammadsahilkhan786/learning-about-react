import Reuse from './reuse'
function Carr() {
     const arr = [
    {
      name: "Anil",
      age: 21,
      email: "anil@gmail.com",
      roll: 231500,
    },
    {
      name: "Rahul",
      age: 22,
      email: "rahul@gmail.com",
      roll: 231501,
    },
    {
      name: "Priya",
      age: 20,
      email: "priya@gmail.com",
      roll: 231502,
    },
    {
      name: "Amit",
      age: 23,
      email: "amit@gmail.com",
      roll: 231503,
    },
  ];


    return(
        <div>
            <h1>Apply map for loop in jsx</h1>
        {
            arr.map((event)=>(
            <Reuse key={event.roll} data={event}/>
            ))
        }
        </div>
    )
}
export default Carr