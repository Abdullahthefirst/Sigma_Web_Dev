import Child from "./Child";

function Parent({ name = "Ali" }) {
  return (
    <div className="border-2 border-blue-500 bg-blue-50 p-6 rounded-lg">
      <h2 className="text-lg font-bold text-blue-700 mb-3">Parent</h2>
      <Child name={name} />
    </div>
  );
}

export default Parent;
