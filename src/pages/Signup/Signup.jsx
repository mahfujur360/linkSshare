import { Link, useNavigate } from "react-router-dom";
import GoogleSignin from "../../components/Share/GoogleSignin/GoogleSignin";
import { use, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import toast, { Toaster } from "react-hot-toast";

const Signup = () => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    imageUrl: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const { createUser, updateUser, signInWithGoogle } = use(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (passwordRegex.test(userData.password)) {
      createUser(userData.email, userData.password)
        .then((result) => {
          const createdUser = result.user;
          if (createdUser) {
            updateUser(userData.name, userData.imageUrl).then(() => {
              toast.success("User created successfully!", {
                position: "top-center",
                duration: 1500,
              });
              navigate("/");
            });
          }
        })
        .catch((error) => {
          console.log(error);
          toast.error("User creation failed!", {
            position: "top-center",
            duration: 1500,
          });
        });
    } else {
      toast.error(
        "Password must be at least 6 characters long and contain at least one uppercase and one lowercase letter.",
        {
          position: "top-center",
          duration: 4000,
        }
      );
    }
  };

  const handleGoogleLogin = () => {
    signInWithGoogle()
      .then((result) => {
        const loggedUser = result.user;
        if (loggedUser) {
          toast.success("User Signin Successful", { duration: 1400 });
          setTimeout(() => {
            navigate("/");
          }, 1500);

          // navigate("/");
        }
      })
      .catch((error) => {
        console.log(error);
        toast.error("An unpexted error occured!", {
          position: "top-center",
          duration: 1500,
        });
      });
  };
  return (
    <div className="hero min-h-[9vh]">
      <div className="hero-content flex-row-reverse gap-16">
        <div className="card shrink-0 shadow-2xl w-[350px]  py-5">
          <h1 className="text-3xl text-center font-bold mt-5">Sign Up</h1>
          <form onSubmit={handleSubmit} className="card-body pb-0">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input
                type="text"
                placeholder="Your Name"
                name="name"
                className="input input-bordered outline-none"
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="email"
                name="email"
                onChange={handleChange}
                className="input input-bordered outline-none"
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Image URL</span>
              </label>
              <input
                type="text"
                placeholder="Image URL"
                name="imageUrl"
                className="input input-bordered outline-none"
                onChange={handleChange}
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
                  onChange={handleChange}
                  name="password"
                  placeholder="Password"
                  className="input input-bordered outline-none"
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
            <div className="form-control mt-3 text-center">
              <button type="submit" className="btn bg-[#D1A054] text-white">
                Sign Up
              </button>
            </div>
          </form>
          <div className="px-8 w-full">
            <p className="text-[#D1A054] text-center mt-3">
              Already registered?
              <Link className="font-bold" to="/login">
                {" "}
                Go to Login
              </Link>
            </p>
            <p className="text-center">Or sign up with</p>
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
  );
};

export default Signup;
