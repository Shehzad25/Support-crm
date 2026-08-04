import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import StatusFilter from "../components/StatusFilter";
import TicketCard from "../components/TicketCard";
import api from "../services/api";

function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchTickets();
    }, 300);

    return () => clearTimeout(timeout);
  }, [search, status]);

  async function fetchTickets() {
    try {
      const response = await api.get("/tickets/", {
        params: {
          search: search || undefined,
          status: status || undefined,
        },
      });

      setTickets(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="max-w-6xl mx-auto p-8">
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500 mb-8">
          Customer Support Tickets
        </p>

        <div className="flex gap-4 mb-8">
          <SearchBar
            value={search}
            onChange={setSearch}
          />

          <StatusFilter
            value={status}
            onChange={setStatus}
          />
        </div>

        <div className="grid gap-5">
          {tickets.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-12 text-center">
              <h2 className="text-2xl font-bold text-gray-700">
                No Tickets Found
              </h2>

              <p className="text-gray-500 mt-2">
                Create your first support ticket.
              </p>
            </div>
          ) : (
            tickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;