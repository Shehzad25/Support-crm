import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../services/api";

function CreateTicket() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customer_name: "",
    customer_email: "",
    subject: "",
    description: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await api.post("/tickets/", form);

      toast.success("Ticket created successfully!");

      navigate("/");
    } catch (err) {
      console.error(err);

      toast.error("Failed to create ticket.");
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-xl"
      >
        <h1 className="text-3xl font-bold mb-6">
          Create Ticket
        </h1>

        <div className="space-y-4">

          <input
            name="customer_name"
            placeholder="Customer Name"
            className="w-full border rounded-lg p-3"
            value={form.customer_name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="customer_email"
            placeholder="Customer Email"
            className="w-full border rounded-lg p-3"
            value={form.customer_email}
            onChange={handleChange}
            required
          />

          <input
            name="subject"
            placeholder="Subject"
            className="w-full border rounded-lg p-3"
            value={form.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            rows="5"
            className="w-full border rounded-lg p-3"
            value={form.description}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Create Ticket
          </button>

        </div>
      </form>
    </div>
  );
}

export default CreateTicket;