function Counter({ count, setCount }) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => setCount(count + 1)}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        +
      </button>
      <button
        onClick={() => setCount(count - 1)}
        className="px-4 py-2 bg-red-600 text-white rounded"
      >
        -
      </button>
      <button
        onClick={() => setCount(0)}
        className="px-4 py-2 bg-gray-600 text-white rounded"
      >
        Reset
      </button>
    </div>
  );
}

export default Counter;
