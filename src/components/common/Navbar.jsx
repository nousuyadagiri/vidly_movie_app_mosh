import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm mb-5">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold fs-3" href="#!">
            Vdly
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink
                  to="/movies"
                  aria-current="page"
                  className={({ isActive }) =>
                    isActive
                      ? "nav-link active border-bottom border-primary border-2 border-start-0 border-end-0 border-top-0"
                      : "nav-link"
                  }
                >
                  Movies
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "nav-link active border-bottom border-primary border-2 border-start-0 border-end-0 border-top-0"
                      : "nav-link"
                  }
                  to="/customers"
                >
                  Customers
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "nav-link active border-bottom border-primary border-2 border-start-0 border-end-0 border-top-0"
                      : "nav-link"
                  }
                  to="/rental"
                >
                  Rentals
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "nav-link active border-bottom border-primary border-2 border-start-0 border-end-0 border-top-0"
                      : "nav-link"
                  }
                  to="/login"
                >
                  Login
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
