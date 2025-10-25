import { use } from "react";
import { AuthContext } from "../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";

const GoogleSignin = () => {
  const { signInWithGoogle } = use(AuthContext);
  const navigate = useNavigate();
  const handleGoogleLogin = () => {
    signInWithGoogle()
      .then((result) => {
        const loggedUser = result.user;
        if (loggedUser) {
          toast.success("User Signin Successful", { autoClose: 1500 });
          navigate("/");
        }
      })
      .catch((error) => {
        console.log(error);
        // toast.error("Failed to Signin", {
        //   position: "top-center",
        //   autoClose: 1500,
        // });
      });
  };
  return (
    <div className="w-full mt-5 flex items-center justify-around mx-auto">
      <button
        onClick={handleGoogleLogin}
        className="flex items-center justify-center border-2 border-gray-600 rounded py-2 cursor-pointer hover:bg-gray-800 w-full"
      >
        <FcGoogle className="text-3xl" />
      </button>
    </div>
  );
};

export default GoogleSignin;
