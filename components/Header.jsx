import React, { useContext, useState } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

// export default function Header () {
//     return <></>
// }

const Header = ({ theme }) => {
  const [isDark, setIsDark] = useContext(ThemeContext);
  //We don't manipulate DOM in react (Bad Pratice). We are implement another method
  // isDark
  //   ? document.body.classList.add("dark")
  //   : document.body.classList.remove("dark");
  // console.log(JSON.parse(localStorage.getItem("isDarkMode")));
  return (
    <header className={`header-container ${isDark ? "dark" : ""}`}>
      <div className="header">
        <h2 className="title">
          <a href="/">Where in the World?</a>
        </h2>
        <p
          className="theme-changer"
          onClick={() => {
            setIsDark(!isDark);
            localStorage.setItem("isDarkMode", !isDark);
          }}
        >
          <span className="dark-mode light">
            <i className={`fa-solid fa-${isDark ? "sun" : "moon"}`} />
            &nbsp;&nbsp;{isDark ? "Light" : "Dark"} Mode
          </span>
        </p>
      </div>
    </header>
  );
};
export default Header;
