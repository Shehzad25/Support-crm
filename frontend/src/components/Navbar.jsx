import { Link } from "react-router-dom";
import { FaTicketAlt } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        <div className="flex items-center gap-3">
          <FaTicketAlt size={24} />

          <h1 className="text-2xl font-bold">
            Support CRM
          </h1>
        </div>

        <Link
          to="/create"
          className="bg-white text-blue-600 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          + New Ticket
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;