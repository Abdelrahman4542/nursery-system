import Sidebar from "../layout/Sidebar";
import Navbar from "../layout/Navbar";

const Layout = ({ children }) => {
  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <div className="flex-grow-1 p-4">
          {children}
        </div>
      </div>
    </>
  );
};

export default Layout;
