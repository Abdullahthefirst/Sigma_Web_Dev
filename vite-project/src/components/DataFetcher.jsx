import { useState, useEffect } from "react";

export default function DataFetcher() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData([
        { id: 1, name: "Apple" },
        { id: 2, name: "Mango" },
        { id: 3, name: "Banana" },
      ]);
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (error) {
    return <p className="p-6 text-red-600 font-medium">Error: {error}</p>;
  }

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white border rounded-lg shadow-sm space-y-3">
      <h2 className="text-xl font-bold text-gray-800">Fruits List</h2>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : data.length === 0 ? (
        <p className="text-gray-500">No data received.</p>
      ) : (
        <ul className="list-disc list-inside space-y-1 text-gray-800">
          {data.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
