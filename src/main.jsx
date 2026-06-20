import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import Remain  from './multiexportimport1.jsx'
import Login ,{Sign} from './multiexportimport2.jsx'
import New, { Route } from './multiexportimport3.jsx';
import Exercise from './jsxexercise.jsx'
import Counter from './statere.jsx'
import Togglehide from './toggle.jsx'
import Multicondition from './mulcon.jsx'
import User from './user.jsx'
import Prac from './p.jsx'
import Wrapper from './wrapper.jsx'
import Input from './practice1.jsx'
import Checkbox from './checkbox.jsx'
import Dp from './radio&drop.jsx'
import Array from './Array.jsx'
import Carr from './carr.jsx'
import Local from './local.jsx'
import Ref from './ref.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App />
    <Login/>
    <Sign/>
    <Remain/>
    <New/>
    <Route/> */
    // <Exercise/>
    // <Counter/>
    // <Togglehide/>
    // <Multicondition/>
    // <User/>
    // <Prac/>
    // <Wrapper/>
    // <Input/>
    // <Checkbox/>
    // <Dp/>
    // <Array/>
    // <Carr/>
    // <Local/>
    <Ref/>
    }

  </StrictMode>,
)
