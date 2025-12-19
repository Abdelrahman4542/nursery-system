import { FaBars } from "react-icons/fa";
import { useContext } from "react";
import { SidebarContext } from "../../context/SidebarContext";

const Navbar = () => {
  const { setOpen } = useContext(SidebarContext);

  return (
    <nav className="navbar navbar-dark bg-dark px-3 d-md-none">
      <button
        className="btn btn-outline-light"
        onClick={() => setOpen(true)}
      >
        <FaBars />
      </button>

      <span className="navbar-brand ms-3">Nursery</span>
    </nav>
  );
};

export default Navbar;
