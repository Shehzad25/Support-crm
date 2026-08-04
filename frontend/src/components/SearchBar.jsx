function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="🔍 Search tickets..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full md:w-96 px-4 py-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}

export default SearchBar;