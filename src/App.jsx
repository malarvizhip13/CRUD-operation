

import { Routes, Route } from "react-router-dom";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import Notes from "./Notes.jsx";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
       <Route path="/register" element={<Register />} />
           <Route path="/notes" element={<Notes/>} />
    </Routes>
  );
}

export default App;