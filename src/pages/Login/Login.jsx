import { Link, useLocation, useNavigate } from "react-router-dom";
import { use, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { AuthContext } from "../../contexts/AuthContext";
import toast, { Toaster } from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.state?.from?.pathname || "/";

  const { signInUser, signInWithGoogle } = use(AuthContext);
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };
  const handlePassChange = (e) => {
    setPassword(e.target.value);
  };
  const goToForgot = () => {
    navigate("/forgot-password", { state: { email } });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    signInUser(email, password)
      .then((result) => {
        const loggedUser = result.user;
        if (loggedUser) {
          toast.success("User Login Successful", { duration: 1000 });
          setTimeout(() => {
            navigate(path);
          }, 1200);
        }
      })
      .catch((error) => {
        toast.error(error.message, { duration: 2000 });
      });
  };

  const handleGoogleLogin = () => {
    signInWithGoogle()
      .then((result) => {
        const loggedUser = result.user;
        if (loggedUser) {
          toast.success("User Signin Successful", { duration: 1200 });
          setTimeout(() => {
            navigate(path);
          }, 1500);
        }
      })
      .catch((error) => {
        console.log(error);
        toast.error("Failed to Signin", {
          position: "top-center",
          duration: 1500,
        });
      });
  };
  return (
    <div className="hero min-h-screen">
      <div className="hero-content flex items-center justify-center">
        <div className="card w-2/4 shrink-0 shadow-2xl w-[350px] py-5">
          <h1 className="text-3xl text-center font-bold mt-5">Login</h1>
          <form onSubmit={handleSubmit} className="card-body pb-0">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="email"
                onChange={handleEmailChange}
                className="outline-none input input-bordered"
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  onChange={handlePassChange}
                  placeholder="Password"
                  className="outline-none input input-bordered pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="z-100 absolute cursor-pointer text-blue-600 top-3 right-3"
                >
                  {showPassword ? (
                    <FaEye size={18} />
                  ) : (
                    <FaEyeSlash size={18} />
                  )}
                </button>
              </div>
            </div>
            <p
              onClick={goToForgot}
              className="text-[#D1A054] cursor-pointer"
              to="forgot-password"
            >
              Forgot Password?
            </p>
            <div className="form-control pt-3">
              <button className="btn bg-[#D1A054] text-white">Sign In</button>
            </div>
          </form>
          <div>
            <p className="text-[#D1A054] text-center mt-3">
              New here?{" "}
              <Link className="font-bold" to="/signup">
                {" "}
                Create a New Account
              </Link>
            </p>
            <p className="text-center">Or sign in with</p>
            <div className="px-8">
              <div className="w-full mt-5 flex items-center justify-around mx-auto">
                <button
                  onClick={handleGoogleLogin}
                  className="flex items-center justify-center border-2 border-gray-600 rounded py-2 cursor-pointer hover:bg-gray-800 w-full"
                >
                  <FcGoogle className="text-3xl" />
                </button>
              </div>
            </div>
            <Toaster position="top-center" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
