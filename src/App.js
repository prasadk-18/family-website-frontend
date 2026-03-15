import {BrowserRouter,Routes,Route} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Events from "./pages/Events";
import AddMember from "./pages/AddMember";
import AddEvent from "./pages/AddEvent";
import MemberDetails from "./pages/MemberDetails";

function App(){

 return(

 <BrowserRouter>

  <Navbar/>

  <Routes>

   <Route path="/" element={<Home/>}/>
   <Route path="/member/:id" element={<MemberDetails/>}/>
   <Route path="/events" element={<Events/>}/>
   <Route path="/add-member" element={<AddMember/>}/>
   <Route path="/add-event" element={<AddEvent/>}/>

  </Routes>

 </BrowserRouter>

 )
}

export default App