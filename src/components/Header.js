import { Link, NavLink } from "react-router";
import "./Header.css";
import { FaRegSun, FaRegMoon } from "react-icons/fa6";
import '../Theme.css';
import {useContext } from "react";
import Data from "../context/Data";
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from "../firebase/Config";
import { signOut } from "firebase/auth";

export default function Header() {
    const [user, loading, error] = useAuthState(auth);
      const {theme, changeTheme} = useContext(Data);

  return (
    <div>
        <header className="header comp">
    <h1><Link to="/">Web Dev Roadmap</Link></h1>


    <button className="theme"
    onClick={() => {
      changeTheme(theme === "light"? "dark" : "light")
    }
    }>{theme === "light"?<FaRegSun/> : <FaRegMoon/>}</button>


    <ul className="flex">
      {!user && <li className="main-list">
        <NavLink className="main-link" to="/Signin">
          Sign In
        </NavLink>
      </li>}
      {!user && <li className="main-list">
        <NavLink className="main-link" to="/Signup">
          Sign Up
        </NavLink>
      </li>}
      {user &&  <li className="main-list">
        <NavLink className="main-link" to="/Basic">
          Basics
        </NavLink>
      </li>}
      {user &&  <li className="main-list">
        <NavLink className="main-link" to="/Framework">
      Frameworks
        </NavLink>
      </li>}
      {user &&  <li className="main-list">
        <NavLink className="main-link" to="/Tasks">
          Tasks
        </NavLink>
      </li>}
      {user && <li onClick={() => {
        signOut(auth).then(() => {
  // Sign-out successful.
  console.log("success sign out")
}).catch((error) => {
  // An error happened.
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
  )
}
