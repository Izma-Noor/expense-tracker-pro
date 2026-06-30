import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./pages/Home";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <>
      <Home
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <ToastContainer
        position="top-right"
        autoClose={2000}
      />
    </>
  );
}

export default App;