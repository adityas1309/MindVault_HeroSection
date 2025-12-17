import { BrowserRouter, Routes, Route } from "react-router";
import Hero from "./components/landing/Hero";

function App() {
  return (
    <BrowserRouter>
      <>
        <Routes>
          <Route path="/" element={<Hero />} />
        </Routes>
      </>
    </BrowserRouter>
  );
}

export default App;
