
import { Navigate, NavLink } from "react-router-dom";

export default function Navbar() {
  
  
  return (
    <nav className="navbar">
      <div className="navbar-container">

        <div className="nav-left">
        <NavLink
          to="/candidatures"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
        }
        >
          Candidatures
        </NavLink>
        </div>
        <div className="nav-right">
          <NavLink
            to="/allgroupe"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
          }
          >
            Groupes
          </NavLink>
        </div>
        <NavLink className="hamburger" to="/parametre">
              

            <span ></span>
            <span ></span>
            <span></span>
          
            
         

          </NavLink>

      </div>
    </nav>
  );
}

