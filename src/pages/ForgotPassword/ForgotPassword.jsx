import { useLocation } from "react-router-dom";

function ForgotPassword() {
  const location = useLocation();
  const prefilledEmail = location.state?.email || "";
  const handleReset = () => {
    window.location.href = "https://mail.google.com";
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h2 className="text-2xl font-bold mb-4">Forgot Password</h2>
      <p className="mb-2 text-gray-200">
        Enter your email to receive a reset link.
      </p>
      <input
        type="email"
        defaultValue={prefilledEmail}
        className="border rounded p-2 mb-3 w-64"
      />
      <button
        onClick={handleReset}
        className="bg-[#F59E0B] text-white px-4 py-2 rounded cursor-pointer"
      >
        Reset Password
      </button>
    </div>
  );
}

export default ForgotPassword;
