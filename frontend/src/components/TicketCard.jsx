import { Link } from "react-router-dom";

function TicketCard({ ticket }) {
  return (
    <Link to={`/ticket/${ticket.id}`}>
      <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition cursor-pointer">

        <div className="flex justify-between">

          <h2 className="font-bold text-lg">
            {ticket.ticket_id}
          </h2>

          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              ticket.status === "Open"
                ? "bg-green-100 text-green-700"
                : ticket.status === "In Progress"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {ticket.status}
          </span>

        </div>

        <h3 className="text-2xl mt-4 font-semibold">
          {ticket.subject}
        </h3>

        <p className="mt-2 text-gray-500">
          {ticket.customer_name}
        </p>

      </div>
    </Link>
  );
}

export default TicketCard;