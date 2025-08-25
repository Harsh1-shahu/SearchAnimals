"use client";
import React, { useState } from "react";

const Search = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query) return;

    const res = await fetch(`/api/search?query=${query}`);
    const data = await res.json();

    if (data.images_results) {
      setResults(data.images_results);
    } else {
      setResults([]);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-center">🐾 Animal Search</h1>

      <form onSubmit={handleSearch} className="flex justify-center mb-6 gap-2">
        <input
          type="text"
          value={query}
          placeholder="Search for an animal..."
          onChange={(e) => setQuery(e.target.value)}
          className="px-4 py-2 border rounded-lg w-64"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Search
        </button>
      </form>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {results.map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-3 rounded-xl shadow hover:scale-105 transition"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="rounded-lg w-full h-40 object-cover"
            />
            <p className="mt-2 text-sm font-medium text-gray-700">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Search;
