import { useSearchParams } from "react-router-dom";

const items = [
  { id: 1, name: "React Handbook", category: "books" },
  { id: 2, name: "Wireless Mouse", category: "electronics" },
  { id: 3, name: "JavaScript Guide", category: "books" },
  { id: 4, name: "Mechanical Keyboard", category: "electronics" },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchText = searchParams.get("q") || "";
  const category = searchParams.get("category") || "all";

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesCategory = category === "all" || item.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-6 bg-white border rounded-lg shadow-sm space-y-4">
      <h2 className="text-xl font-bold text-gray-800">Products Search</h2>

      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchParams({ q: e.target.value, category })}
          placeholder="Search products..."
          className="border rounded px-3 py-2 flex-1 min-w-48"
        />

        <select
          value={category}
          onChange={(e) => setSearchParams({ q: searchText, category: e.target.value })}
          className="border rounded px-3 py-2"
        >
          <option value="all">All Categories</option>
          <option value="books">Books</option>
          <option value="electronics">Electronics</option>
        </select>
      </div>

      {filteredItems.length === 0 ? (
        <p className="text-gray-500">No matching products found.</p>
      ) : (
        <ul className="list-disc list-inside space-y-1 text-gray-800">
          {filteredItems.map((item) => (
            <li key={item.id}>
              {item.name} <span className="text-sm text-gray-500">({item.category})</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
