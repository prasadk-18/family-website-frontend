import { Link } from "react-router-dom";

function Navbar(){
 return(
  <nav>

    <div className="nav-container">

<div className="logo">
Our Family
</div>
<div className="nav-links">
   <Link to="/">Home</Link>
   <Link to="/events">Events</Link>
   <Link to="/add-member">Add Member</Link>
   <Link to="/add-event">Add Event</Link>
</div>
</div>
  </nav>
 )
}

export default Navbar