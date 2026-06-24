import { Link, NavLink } from "react-router";
import "./Header.css";
import { FaRegSun, FaMoon } from "react-icons/fa6";
import "../theme.css";
import { useContext } from "react";
import Data from "../context/Data.jsx";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config.js";
import { signOut } from "firebase/auth";
import { useTranslation } from "react-i18next";
export default function Header() {
  const [user, loading, error] = useAuthState(auth);
  const { theme, changeTheme } = useContext(Data);
  const { t, i18n } = useTranslation();
  return (
    <div>
      <header className="header">
        <h1>
          <Link to="/">{t("title")}</Link>
        </h1>
        <button
          className="theme"
          onClick={() => {
            changeTheme(theme === "light" ? "dark" : "light");
          }}
        >
          {theme === "light" ? <FaMoon /> : <FaRegSun />}
        </button>
        <ul className="flex">
          {user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Basics">
                {t("profile")}
              </NavLink>
            </li>
          )}
          {user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Frameworks">
                {t("framework")}
              </NavLink>
            </li>
          )}
          {user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Tasks">
                {t("task")}
              </NavLink>
            </li>
          )}

          <li className="main-list lang">
            <p> {t("language")}</p>
            <ul className="drop-menu">
              <li
                onClick={() => {
                  i18n.changeLanguage("en");
                }}
              >
                English
                {i18n.language === "en" && (
                  <i className="fa-solid fa-check"></i>
                )}
              </li>
              <li
                dir="rtl"
                onClick={() => {
                  i18n.changeLanguage("ar");
                }}
              >
                العربية{" "}
                {i18n.language === "ar" && (
                  <i className="fa-solid fa-check"></i>
                )}
              </li>
              <li
                onClick={() => {
                  i18n.changeLanguage("fr");
                }}
              >
                Frensh{" "}
                {i18n.language === "fr" && (
                  <i className="fa-solid fa-check"></i>
                )}
              </li>
            </ul>
          </li>

          {!user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Signin">
                {t("signIn")}
              </NavLink>
            </li>
          )}
          {!user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Signup">
                {t("signUp")}
              </NavLink>
            </li>
          )}
          {user && (
            <li
              onClick={() => {
                signOut(auth)
                  .then(() => {
                    console.log("sucess sign out");
                  })
                  .catch((error) => {
                    console.log("fail sign out");
                  });
              }}
              className="main-list"
            >
              <button className="main-link signout">{t("signOut")}</button>
            </li>
          )}
        </ul>
      </header>
    </div>
  );
}
