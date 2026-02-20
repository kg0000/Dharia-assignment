import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AdminConsole from "./pages/AdminConsole";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminConsole />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;