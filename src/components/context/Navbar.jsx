import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import NavLink from "./NavLink";

export const NavbarContext = createContext();

// custom Hook
export const useAppContext = () => useContext(NavbarContext);

const Navbar = () => {
  const [user, setUser] = useState({
    name: "Nousu",
    email: "nousuyadagiri20@gamil.com",
  });
  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, logout }), [user, logout]);
  
//   ("Recreate the value object only when user or logout changes.");
//   [user, logout];

  return (
    <NavbarContext.Provider value={value}>
      <nav className="d-flex align-items-center gap-4">
        <h4>CONTEXT API</h4>
        <NavLink />
      </nav>
    </NavbarContext.Provider>
  );
};

export default Navbar;
