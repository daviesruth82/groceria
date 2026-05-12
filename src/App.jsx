import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import LandingPage from "./Page/LandingPage";

import DetailPage from "./component/DetailPage";
import Login from "./Page/Login";
import Signup from "./Page/Signup";
import Addcart from "./Page/Addcart";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/product-detail/:id" element={<DetailPage />} />
        <Route path="/cart" element={<Addcart />} />

        <Route path="/login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
