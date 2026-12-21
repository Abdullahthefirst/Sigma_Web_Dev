import { useEffect, useState } from "react";
import axios from "axios";

export default function AxiosUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        setUsers(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) {
    return <p className="p-6 text-gray-500">Loading users...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-600 font-medium">Error: {error}</p>;
  }

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white border rounded-lg shadow-sm space-y-3">
      <h2 className="text-xl font-bold text-gray-800">Users (Axios)</h2>
      <ul className="list-disc list-inside space-y-1 text-gray-800">
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
