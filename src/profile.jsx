// function Profile({name,age,email,univ,uniroll}){
function Profile({userobject}){

    return (
        <div>
           { /* <h1>name:{name}</h1>
            <h1>age:{age}</h1>
            <h1>email:{email}</h1>
            <h1>university:{univ}</h1>
            <h1>university roll:{uniroll}</h1> */}

            <h1>name:{userobject.name}</h1>
            <h1>age:{userobject.age}</h1>
            <h1>email:{userobject.email}</h1>
            <h1>university roll:{userobject.universityroll}</h1>
            <h1>university :{userobject.university}</h1>
            <hr />

        </div>
    )
}
export default Profile;