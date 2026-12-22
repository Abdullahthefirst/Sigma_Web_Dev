import { Link, useParams } from "react-router-dom";
import { users } from "../data/users";

export default function UserDetail() {
  const { id } = useParams();
  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return (
      <div className="p-6 bg-white border rounded-lg shadow-sm space-y-3">
        <h2 className="text-xl font-bold text-red-600">User Not Found</h2>
        <p className="text-gray-600">No user exists with ID: {id}</p>
        <Link to="/users" className="text-blue-600 hover:underline">
          Back to Users
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white border rounded-lg shadow-sm space-y-2">
      <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
      <p className="text-gray-700">Role: {user.role}</p>
      <p className="text-gray-700">Email: {user.email}</p>
      <Link to="/users" className="inline-block mt-2 text-blue-600 hover:underline">
        ← Back to Users
      </Link>
    </div>
  );
}
