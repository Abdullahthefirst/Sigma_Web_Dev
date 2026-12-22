import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="p-6 bg-white border rounded-lg shadow-sm space-y-3">
      <h1 className="text-2xl font-bold text-red-600">404 - Page Not Found</h1>
      <p className="text-gray-600">The page you are looking for does not exist.</p>
      <Link to="/" className="inline-block text-blue-600 hover:underline">
        Go Home
      </Link>
    </div>
  );
}
