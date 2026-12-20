import { useState } from "react";

export default function Form() {
  const [form, setForm] = useState({
    name: "",
    role: "student",
    agree: false,
  });
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(form);
  }

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white border rounded-lg shadow-sm space-y-4">
      <h2 className="text-xl font-bold text-gray-800">User Form</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Role
          </label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="developer">Developer</option>
          </select>
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
          />
          I agree to the terms
        </label>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Submit
        </button>
      </form>

      {submitted && (
        <div className="p-3 bg-gray-100 rounded text-sm text-gray-800">
          <p><strong>Name:</strong> {submitted.name}</p>
          <p><strong>Role:</strong> {submitted.role}</p>
          <p><strong>Agreed:</strong> {submitted.agree ? "Yes" : "No"}</p>
        </div>
      )}
    </div>
  );
}
