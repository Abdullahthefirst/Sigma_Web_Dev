import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  function handleLogin() {
    navigate("/dashboard");
  }

  return (
    <div className="p-6 bg-white border rounded-lg shadow-sm space-y-3">
      <h1 className="text-2xl font-bold text-gray-800">Login Page</h1>
      <button
        onClick={handleLogin}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Login (Go to Dashboard)
      </button>
    </div>
  );
}
