import { Link, NavLink } from "react-router";
import "./Header.css";
import { FaRegSun, FaMoon } from "react-icons/fa6";
import  '../theme.css'
import {useContext } from "react";
import Data from "../context/Data.jsx";
import { useAuthState } from 'react-firebase-hooks/auth';
import {auth} from "../firebase/Config.js"
import { signOut } from "firebase/auth";

export default function Header() {
  const [user, loading, error] = useAuthState(auth);
  const {theme, changeTheme} = useContext(Data);
  return (
    <div>
      <header className="header">
        <h1>
          <Link to="/">Web Dev Roadmap</Link>
        </h1>
  <button className="theme"
  onClick={() => {
    changeTheme(theme === "light"? "dark" : "light");
  }
  }
  >
    {theme === "light"? <FaMoon /> :  <FaRegSun />}
        </button>
        <ul className="flex">
          {user && <li className="main-list">
            <NavLink className="main-link" to="/Basics">
              Basics
            </NavLink>
          </li>}
        {user &&   <li className="main-list">
            <NavLink className="main-link" to="/Frameworks">
              Frameworks
            </NavLink>
          </li>}
        {user &&   <li className="main-list">
            <NavLink className="main-link" to="/Tasks">
              Tasks
            </NavLink>
            
          </li>}

           <li className="main-list lang">
            <p>Language</p>
            <ul className="drop-menu">
              <li>English{true && <i className="fa-solid fa-check"></i>}</li>
              <li dir="rtl">العربية {false && <i className="fa-solid fa-check"></i>}</li>
              <li>Frensh {false && <i className="fa-solid fa-check"></i>}</li>
            </ul>
           </li>


        {!user &&  <li className="main-list">
            <NavLink className="main-link" to="/Signin">
              Sign in
            </NavLink>
          </li>}
          {!user && <li className="main-list">
            <NavLink className="main-link" to="/Signup">
              Sign up
            </NavLink>
          </li>}
            {user && <li onClick={() => {
              signOut(auth).then(() => {
  console.log("sucess sign out")
}).catch((error) => {
    console.log("fail sign out")
});
            }
            }
             className="main-list">
            <button className="main-link signout">
              Sign out
            </button>
          </li>}
        </ul>
      </header>
    </div>
  );
}