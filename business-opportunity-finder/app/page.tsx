"use client";

import { useState } from "react";

export default function Home() {

  // Fake business data
  const businesses = [
    {
      name: "Sharma Gym",
      website: false,
      instagram: false,
      facebook: true,
      score: 91,
    },

    {
      name: "Verma Bakery",
      website: true,
      instagram: false,
      facebook: false,
      score: 82,
    },

    {
      name: "Rohini Salon",
      website: false,
      instagram: true,
      facebook: false,
      score: 88,
    },
  ];

  // Search input state
  const [search, setSearch] = useState("");

  // Filter businesses
  const filteredBusinesses = businesses.filter((business) =>
    business.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-black text-white p-8">

      {/* Heading */}
      <h1 className="text-5xl font-bold text-cyan-400 text-center">
        BizFinder AI
      </h1>

      <p className="text-center text-gray-400 mt-4">
        Find businesses with missing digital opportunities
      </p>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mt-10 flex">

        <input
          type="text"
          placeholder="Search business..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 p-4 bg-gray-900 border border-gray-700 rounded-l-xl outline-none"
        />

        <button className="bg-cyan-500 text-black px-8 rounded-r-xl font-bold">
          Search
        </button>

      </div>

      {/* Results */}
      <div className="grid md:grid-cols-3 gap-6 mt-16">

        {filteredBusinesses.map((business, index) => (

          <div
            key={index}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
          >

            <h2 className="text-2xl font-bold text-cyan-400">
              {business.name}
            </h2>

            <div className="mt-4 space-y-2">

              <p>
                Website:
                {business.website ? " ✅ Yes" : " ❌ No"}
              </p>

              <p>
                Instagram:
                {business.instagram ? " ✅ Yes" : " ❌ No"}
              </p>

              <p>
                Facebook:
                {business.facebook ? " ✅ Yes" : " ❌ No"}
              </p>

            </div>

            <div className="mt-6">
              <span className="bg-cyan-500 text-black px-4 py-2 rounded-xl font-bold">
                Opportunity Score: {business.score}
              </span>
            </div>

          </div>

        ))}

      </div>

    </main>
  );
}