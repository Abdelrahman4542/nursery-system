import { useState } from "react";
import { authFetch } from "../../services/api";

export default function AddChild() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    parentName: "",
    parentPhone: "",
  });
  const [msg, setMsg] = useState("");

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await authFetch("/children", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setMsg("Child added successfully ✅");
      setForm({ name: "", age: "", parentName: "", parentPhone: "" });
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="p-6 max-w-xl">
      <h2 className="text-2xl font-bold mb-4">Add Child</h2>

      {msg && <div className="mb-3 text-sm">{msg}</div>}

      <form onSubmit={submit} className="bg-white p-6 rounded-xl shadow">
        {[
          ["name", "Child Name"],
          ["age", "Age"],
          ["parentName", "Parent Name"],
          ["parentPhone", "Parent Phone"],
        ].map(([key, label]) => (
          <input
            key={key}
            name={key}
            value={form[key]}
            onChange={onChange}
            placeholder={label}
            className="w-full mb-3 p-3 border rounded"
            required
          />
        ))}

        <button className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700">
          Add Child
        </button>
      </form>
    </div>
  );
}
