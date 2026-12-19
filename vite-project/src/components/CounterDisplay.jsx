function CounterDisplay({ count }) {
  return (
    <div className="border p-4 rounded-lg bg-white shadow-sm">
      <h2 className="text-2xl font-bold text-gray-800">Count: {count}</h2>
    </div>
  );
}

export default CounterDisplay;
