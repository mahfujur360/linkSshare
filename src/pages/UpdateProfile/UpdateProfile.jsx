import { use, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import toast, { Toaster } from "react-hot-toast";

export default function UpdateProfile() {
  const { user, updateUser } = use(AuthContext);
  const [profile, setProfle] = useState({
    displayName: user?.displayName,
    photoURL: user?.photoURL,
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser(profile.displayName, profile.photoURL)
      .then(() => {
        toast.success("Profile updated successfully!", {
          duration: 1400,
          position: "top-center",
        });

        setTimeout(() => {
          navigate("/profile");
        }, 1500);
      })
      .catch((error) => {
        console.log("error", error);
        // toast.error("Error updating profile");
      });
  };

  const handleChange = (e) => {
    setProfle((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-10">
      <div className="card w-full max-w-md bg-base-100 shadow-xl border border-gray-200">
        <div className="card-body">
          <h2 className="text-2xl font-bold text-center text-white mb-6">
            Update Profile
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label text-gray-200 pb-2">
                <span className="label-text font-medium">Name</span>
              </label>
              <input
                name="displayName"
                placeholder="Enter image URL"
                value={profile?.displayName}
                onChange={handleChange}
                className="input input-bordered w-full"
                required
              />
            </div>
            <div className="form-control">
              <label className="label text-gray-200 pb-2">
                <span className="label-text font-medium">Image URL</span>
              </label>
              <input
                name="photoURL"
                type="url"
                placeholder="Enter image URL"
                value={profile?.photoURL}
                onChange={handleChange}
                className="input input-bordered w-full"
              />
            </div>

            <button
              type="submit"
              className="btn w-full bg-[#F59E0B] hover:bg-[#F59E0B] text-white"
            >
              Save
            </button>
          </form>
          <Toaster />
        </div>
      </div>
    </div>
  );
}
