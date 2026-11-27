import React from "react";

const Navbar = ({ totalCounters }) => {
  return (
    <>
      <nav className="navbar bg-dark mb-4">
        <div className="container-fluid">
          <a className="navbar-brand text-white" href="#!">
            Navbar{" "}
            <span className="badge bg-secondary rounded-pill">
              {totalCounters}
            </span>
          </a>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
