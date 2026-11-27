import React from "react";
import { Link, NavLink } from "react-router-dom";

const NavBar = ({ user }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-4 shadow-sm">
      <Link className="navbar-brand fs-4 fw-bold text-primary" to="/">
        Vidly
      </Link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNavAltMarkup"
        aria-controls="navbarNavAltMarkup"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div className="navbar-nav flex-fill">
          <NavLink className="nav-item nav-link" to="/movies">
            Movies
          </NavLink>
          <NavLink className="nav-item nav-link" to="/customers">
            Customers
          </NavLink>
          <NavLink className="nav-item nav-link" to="/rentals">
            Rentals
          </NavLink>
          {!user && (
            <div className="ms-lg-auto d-flex gap-3">
              <NavLink className="nav-item nav-link" to="/login">
                Login
              </NavLink>
              <NavLink className="nav-item nav-link" to="/register">
                Register
              </NavLink>
            </div>
          )}
          {user && (
            <div className="ms-lg-auto d-flex">
              <NavLink className="nav-item nav-link" to="/profile">
                {user.name}{" "}
                <i className="ri-user-fill me-3 bg-primary text-white p-2 shadow-sm rounded-circle ms-1"></i>
              </NavLink>
              <NavLink className="nav-item nav-link" to="/logout">
                Logout{" "}
                <i className="ri-logout-circle-line bg-danger text-white p-2 shadow-sm rounded-circle"></i>
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
