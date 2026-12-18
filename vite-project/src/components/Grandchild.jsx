function Grandchild({ name }) {
  return (
    <div className="border-2 border-purple-500 bg-purple-50 p-4 rounded-lg">
      <h4 className="text-sm font-semibold text-purple-700 mb-1">Grandchild</h4>
      <p className="text-gray-800">Hello, {name}!</p>
    </div>
  );
}

export default Grandchild;
