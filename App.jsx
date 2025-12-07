import "./App.css";
import "./Country.css";
import { Outlet } from "react-router-dom";
import Header from "./components/Header";
// import { useState } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
export default function App() {
  return (
    <ThemeProvider>
      <Header />
      <Outlet />
    </ThemeProvider>

    // {/* <Header theme={[isDark, setIsDark]} />
    // <Outlet context={[isDark, setIsDark]} /> */}
    // <ThemeContext.Provider value={[isDark, setIsDark]}>
    //   <ThemeProvider></ThemeProvider>
    //   <Header />
    //   <Outlet />
    //   {/* <Header theme={[isDark, setIsDark]} />
    //   <Outlet context={[isDark, setIsDark]} /> */}
    // </ThemeContext.Provider>
  );
}
