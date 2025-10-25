import { Outlet } from "react-router-dom";
import Navbar from "../components/Share/Navbar/Navbar";
import Footer from "../components/Share/Footer/Footer";
const MainLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayout;
