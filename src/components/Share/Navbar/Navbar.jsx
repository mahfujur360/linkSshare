import { Link } from "react-router-dom";
import logo from "../../../assets/logo.png";
import { use } from "react";
import { AuthContext } from "../../../contexts/AuthContext";
import { IoHomeOutline } from "react-icons/io5";
import toast, { Toaster } from "react-hot-toast";

const Navbar = () => {
  const { user, signOutUser } = use(AuthContext);

  const handleLogout = () => {
    signOutUser()
      .then(() => {
        toast.success("Logged out successfully", {
          duration: 1400,
          position: "top-center",
        });

        setTimeout(() => {}, 1500);
      })
      .catch((error) => {
        console.error("Logout Error:", error);
      });
  };

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <button
            tabIndex={0}
            role="button"
            className="btn btn-ghost lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </button>
          <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box z-100 mt-3 w-52 p-2 shadow">
            <li>
              <Link className="btn" to="/">
                <IoHomeOutline />
                Home
              </Link>
            </li>

            {!user?.email && (
              <>
                <li className="flex">
                  <Link className="btn" to="/login">
                    Login
                  </Link>
                </li>
                <li>
                  <Link className="btn" to="/signup">
                    Signup
                  </Link>
                </li>
              </>
            )}
            {user?.email && (
              <>
                <li>
                  <Link
                    data-tip={user?.displayName}
                    className="btn tooltip tooltip-bottom  flex item-center gap-2"
                    to="/profile"
                  >
                    <img
                      className="w-[20px] h-[20px] rounded-full"
                      src={user?.photoURL}
                      alt=""
                    />{" "}
                    My Profile
                  </Link>
                </li>
                <li>
                  <button
                    className="btn bg-[#F59E0B] font-bold text-gray-900"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl flex items-center">
          <img className="w-10 h-10" src={logo} alt="" />{" "}
          <span className="text-gray-300">SkillLink</span>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link to="/">
              <IoHomeOutline />
              Home
            </Link>
          </li>

          {!user?.email && (
            <>
              <li className="flex">
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/signup">Signup</Link>
              </li>
            </>
          )}
          {user?.email && (
            <>
              <li>
                <Link
                  data-tip={user?.displayName}
                  className="tooltip tooltip-bottom  flex item-center gap-2"
                  to="/profile"
                >
                  <img
                    className="w-[20px] h-[20px] rounded-full"
                    src={user?.photoURL}
                    alt=""
                  />{" "}
                  My Profile
                </Link>
              </li>
              <li>
                <button
                  className="bg-[#F59E0B] font-bold text-gray-900"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
        <Toaster position="top-center" />
      </div>
    </div>
  );
};

export default Navbar;
