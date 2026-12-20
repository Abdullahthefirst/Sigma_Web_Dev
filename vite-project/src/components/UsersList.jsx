import { useState, useEffect } from "react";

export default function UsersList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm space-y-2">
      <h2 className="text-xl font-bold">Users</h2>
      <ul className="list-disc list-inside space-y-1 text-gray-800">
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
