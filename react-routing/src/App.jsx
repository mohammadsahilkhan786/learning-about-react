import { Routes, Route } from "react-router-dom";
import Header from "./navbar.jsx";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Login from "./Login.jsx";
import College from "./college.jsx";
import Detail from "./collegedetail.jsx";
import Student from "./collegestudent.jsx";
import Department from "./collegedepartment.jsx";

function App() {
  return (
    <>
      {/* <Header /> */}

      <Routes>
        <Route element={<Header/>}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
        </Route>

        <Route path="/college" element={<College />}>
        {/* self closed nahi karenga kyu ki nested route hai */}
          <Route path="student" element={<Student />} />
          <Route path="department" element={<Department />} />
          <Route path="detail" element={<Detail />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;