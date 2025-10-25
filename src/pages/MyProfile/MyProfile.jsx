import { use } from "react";
import { FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

function MyProfile() {
  const { user } = use(AuthContext);
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-10">
      <div className="card w-full max-w-md bg-base-100 shadow-xl border border-gray-200">
        <div className="card-body items-center text-center">
          <div className="avatar">
            <div className="w-28 rounded-full ring ring-[#632EE3] ring-offset-base-100 ring-offset-2">
              <img src={user?.photoURL} alt="Profile Image" />
              <p>photo{user?.photoURL}</p>
            </div>
          </div>
          <h2 className="text-2xl font-bold mt-4 text-gray-100">
            {user?.displayName}
          </h2>
          <p className="text-gray-300 mb-4">{user?.email}</p>
          <div className="divider"></div>
          <Link
            to="/profile/update"
            className="btn bg-[#F59E0B] hover:bg-[#F59E0B] text-white gap-2"
          >
            <FaEdit />
            Update Profile
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MyProfile;
