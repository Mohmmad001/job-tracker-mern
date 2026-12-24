import "./App.css";
import Intro from "./Intro.jsx";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import Job from "./Job.jsx";
import Edit from "./Edit.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/:username/job" element={<Job />} />
        <Route path="/:username/job/edit/:id" element={<Edit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
