import { useState } from "react";

function ObjectState() {
  const [user, setUser] = useState({ name: "Ali", age: 20 });

  return (
    <div className="border p-4 rounded-lg bg-white shadow-sm space-y-2">
      <h2 className="text-lg font-bold">Object State</h2>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <div className="flex gap-2">
        <button
          onClick={() => setUser({ ...user, age: user.age + 1 })}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Increase Age
        </button>
        <button
          onClick={() => setUser({ ...user, name: "Abdullah" })}
          className="px-3 py-1 bg-gray-700 text-white rounded"
        >
          Change Name
        </button>
      </div>
    </div>
  );
}

export default ObjectState;
