import { useState } from "react";

function NestedObjectState() {
  const [user, setUser] = useState({
    name: "Ali",
    address: {
      city: "Karachi",
      country: "Pakistan",
    },
  });

  return (
    <div className="border p-4 rounded-lg bg-white shadow-sm space-y-2">
      <h2 className="text-lg font-bold">Nested Object State</h2>
      <p>Name: {user.name}</p>
      <p>City: {user.address.city}</p>
      <p>Country: {user.address.country}</p>
      <button
        onClick={() =>
          setUser({
            ...user,
            address: {
              ...user.address,
              city: user.address.city === "Karachi" ? "Lahore" : "Karachi",
            },
          })
        }
        className="px-3 py-1 bg-green-600 text-white rounded"
      >
        Toggle City
      </button>
    </div>
  );
}

export default NestedObjectState;
