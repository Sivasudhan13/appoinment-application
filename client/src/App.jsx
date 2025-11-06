import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Doctors from "./pages/Doctors";
import MyAppoinment from "./pages/MyAppoinment";
import MyProfile from "./pages/MyProfile";
import Login from "./pages/Login";
import NavBar from "./components/NavBar";

const App = () => {
  return (
    <>
      <div className="px-4">
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:speciality" element={<Doctors />} />
          <Route path="/login" element={<Login />} />
          <Route path="/myappoinment" element={<MyAppoinment />} />
          <Route path="/myprofile" element={<MyProfile />} />
          <Route path="/myappoinment/:docID" element={<MyAppoinment />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
