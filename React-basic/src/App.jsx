import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Header from "./components/common/Header.jsx";
import Movies from "./components/BackendDeatils/Movies.jsx";
import EditMovie from "./components/BackendDeatils/EditMovie.jsx";
import SingleMovie from "./components/BackendDeatils/SingleMovie.jsx";
import Login from "./components/authenticationPages/Login.jsx";
import Register from "./components/authenticationPages/Register.jsx";
import LoginPage from "./components/authenticationPages/LoginPage.jsx";

const App = () => {
  const [user, setUser] = useState(false);
  return (
    <>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{ duration: 2000 }} />
        <Header />
        <Routes>
          {user ? (
            <>
              <Route path="/" element={<Movies />} />
            </>
          ) : (
            <Route path="/" element={<Login />} />
          )}
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:movieId" element={<SingleMovie />} />
          <Route path="/editmovie" element={<EditMovie />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/login-page" element={<LoginPage />} />

          <Route
            path="*"
            element={
              <div>
                <h4>Page was not found....!</h4>
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
