function Arr() {
  const array1 = ["anil", "dev", "gola", "raju"];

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

  return (
    <>
      <h1>Dummy table</h1>
      <table border="2px black solid">
        <tr>
          <td>name</td>
          <td>age</td>
          <td>email</td>
          <td>roll</td>
        </tr>
        <tbody>
          <tr>
            <td>Anil</td>
            <td>21</td>
            <td>anil@gmail.com</td>
            <td>231500</td>
          </tr>
          <tr>
            <td>Rahul</td>
            <td>22</td>
            <td>rahul@gmail.com</td>
            <td>231501</td>
          </tr>
          <tr>
            <td>Priya</td>
            <td>20</td>
            <td>priya@gmail.com</td>
            <td>231502</td>
          </tr>
          <tr>
            <td>Amit</td>
            <td>23</td>
            <td>amit@gmail.com</td>
            <td>231503</td>
          </tr>
        </tbody>
      </table>

     {/* after dummy using map function  */}

      <h1>loop in jsx by map function</h1>
      <table border="2px solid black">
        <tr>
          <td>name</td>
          <td>age</td>
          <td>email</td>
          <td>roll</td>
        </tr>
        <tbody >
          {arr.map((event) => (
            <tr>
              <td>{event.name}</td>
              <td>{event.age}</td>
              <td>{event.email}</td>
              <td>{event.roll}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
export default Arr;
