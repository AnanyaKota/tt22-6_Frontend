import { BrowserRouter, Routes, Route } from "react-router-dom";
import Reg from "./Reg";
import Home from "./Home";

function App() {
  return (
    <>
      <h1>I am App</h1>

      <BrowserRouter>
        <Routes>
          <Route path="/h" element={<Home />} />
          <Route path="/reg" element={<Reg />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;