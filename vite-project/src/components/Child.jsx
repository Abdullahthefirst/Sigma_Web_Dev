import Grandchild from "./Grandchild";

function Child({ name }) {
  return (
    <div className="border-2 border-green-500 bg-green-50 p-5 rounded-lg">
      <h3 className="text-base font-semibold text-green-700 mb-3">Child</h3>
      <Grandchild name={name} />
    </div>
  );
}

export default Child;
