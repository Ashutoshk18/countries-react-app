import React, { useContext, useEffect, useState } from "react";
import React from "react";
import SearchBar from "./SearchBar";
import SelectMenu from "./SelectMenu";
import CountriesList from "./CountriesList";
import { useOutletContext } from "react-router-dom";
import { ThemeContext } from "../contexts/ThemeContext";
// import { useWindowSize } from "../hooks/useWindowSize";
export default function Home() {
  const [query, setQuery] = React.useState("");
  const [isDark] = useContext(ThemeContext);
  const a = useContext(ThemeContext);
  // console.log(a); //undefined if no value is passed inside the [createContext()];
  // console.log(theme);

  //Implementing a customHook type
  // const [windowSize, setWindowSize] = useState({
  //   width: window.innerWidth,
  //   height: window.innerHeight,
  // });
  // useEffect(() => {
  //   window.addEventListener("resize", () => {
  //     setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  //   });
  // }, []);

  //Implemented customHook
  // const windowSize = useWindowSize();
  return (
    <>
      <main className={`${isDark ? "dark" : ""}`}>
        <div className="search-filter-container">
          <SearchBar setQuery={setQuery} />
          <SelectMenu setQuery={setQuery} />
        </div>
        {/* <div style={{ textAlign: "center", fontSize: "32px" }}>
          {windowSize.width} x {windowSize.height}
        </div> */}
        <CountriesList query={query} />
      </main>
    </>
  );
}
