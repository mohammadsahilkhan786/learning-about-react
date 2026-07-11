import Profile from "./profile";
import Arrprops  from "./arrprops";

function User(){
    // const university="University of Calcutta";
    // const universityroll=123456789;

    const userobject1={
        name:"Md sahil khan",
        age:21,
        email:"sahil123@gmail.com",
        universityroll:123456789,
        university:"University of Calcutta"
    }
    // agr bhott sare student ka detail hai tab har ka ek object bana do
     const userobject2={
        name:"Sohil khan",
        age:23,
        email:"sohil123@gmail.com",
        universityroll:123456788,
        university:"University of Calcutta"
    }   
     const userobject3={
        name:"Peter khan",
        age:20,
        email:"peter123@gmail.com",
        universityroll:123458,
        university:"University of Calcutta"
    } 


    const arr=["iet","iiit","iit","nit","du","calcutta university","jmi","amity","sharda university"];

    return (
        <div>
            <h1>This is all learn about props</h1>
            <Arrprops arr={arr[0]}/>

            {/* <Profile name="Md sahil khan" age={21} email="sahil23@gmail.com" univ={university} uniroll={universityroll}/>; */}

            <Profile userobject={userobject1}/>
            <Profile userobject={userobject2}/>
            <Profile userobject={userobject3}/>

        </div>
    )
}
export default User;