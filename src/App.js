import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Movies from "./components/Movies";
import Customers from "./components/Customers";
import MovieForm from "./components/MovieForm";
import Rental from "./components/Rental";
import Navbar from "./components/common/Navbar";
import LoginForm from "./components/LoginForm";
import NewLoginForm from "./components/practice/NewLoginForm";
import NewRegisterForm from "./components/practice/NewRegisterForm";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<NewRegisterForm />} />
            <Route path="/movies/:id" element={<MovieForm />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/movieform" element={<MovieForm />} />
            <Route path="/rental" element={<Rental />} />
            <Route path="/login" element={<LoginForm />} />
            <Route
              path="*"
              element={
                <div>
                  <h1 className="text-danger text-center">
                    Page was not Found...
                  </h1>
                </div>
              }
            />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;
