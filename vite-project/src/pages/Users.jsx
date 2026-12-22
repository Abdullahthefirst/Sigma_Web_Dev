import { Link } from "react-router-dom";
import { users } from "../data/users";

export default function Users() {
  return (
    <div className="p-6 bg-white border rounded-lg shadow-sm space-y-3">
      <h2 className="text-xl font-bold text-gray-800">Users</h2>
      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id}>
            <Link
              to={`/users/${user.id}`}
              className="text-blue-600 hover:underline font-medium"
            >
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
