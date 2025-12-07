import { createRoot } from "react-dom/client";
import App from "./App.jsx";
// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import Contact from "./components/contact.jsx";
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import Error from "./components/Error.jsx";
import CountryDetail from "./components/CountryDetail.jsx";
//Define the configuration inside the 'router' variable
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/:country",
        element: <CountryDetail />,
      },
    ],
  },
]);

const root = createRoot(document.querySelector("#root"));
// root.render(<App />);

//Pass the 'router' as a prop to the RouterProvider
root.render(<RouterProvider router={router} />);
