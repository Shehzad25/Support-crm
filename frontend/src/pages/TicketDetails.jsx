import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../services/api";
import Navbar from "../components/Navbar";

function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchTicket();
  }, []);

  async function fetchTicket() {
    try {
      const response = await api.get(`/tickets/${id}`);
      setTicket(response.data);
      setStatus(response.data.status);
    } catch (err) {
      console.error(err);
      toast.error("Unable to load ticket.");
      navigate("/");
    }
  }

  async function updateStatus() {
    try {
      await api.put(`/tickets/${id}`, {
        status,
      });

      toast.success("Status updated successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status.");
    }
  }

  async function deleteTicket() {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/tickets/${id}`);

      toast.success("Ticket deleted successfully!");

      navigate("/");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete ticket.");
    }
  }

  if (!ticket) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="max-w-3xl mx-auto p-8">
        <div className="bg-white rounded-xl shadow-lg p-8">

          <h1 className="text-3xl font-bold mb-6">
            Ticket Details
          </h1>

          <div className="space-y-4">

            <p>
              <strong>Ticket ID:</strong> {ticket.ticket_id}
            </p>

            <p>
              <strong>Customer:</strong> {ticket.customer_name}
            </p>

            <p>
              <strong>Email:</strong> {ticket.customer_email}
            </p>

            <p>
              <strong>Subject:</strong> {ticket.subject}
            </p>

            <div>
              <strong>Description:</strong>

              <div className="mt-2 border rounded-lg p-4 bg-slate-50">
                {ticket.description}
              </div>
            </div>

            <div>
              <label className="font-semibold block mb-2">
                Status
              </label>

              <select
                className="w-full border rounded-lg p-3"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            <div className="flex gap-4 pt-4">

              <button
                onClick={updateStatus}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition"
              >
                Update Status
              </button>

              <button
                onClick={deleteTicket}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg transition"
              >
                Delete Ticket
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default TicketDetails;