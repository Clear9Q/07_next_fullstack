"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AttractionsPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("/api/attractions")
      .then((res) => res.json())
      .then((data) => setItems(data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-8 text-center">
        All Attractions
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-xl rounded-xl overflow-hidden hover:scale-105 transition transform"
          >
            <img
              src={item.coverimage}
              alt={item.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-5 space-y-3">
              <h2 className="text-xl font-bold">{item.name}</h2>
              <p className="text-gray-600">
                {item.detail.substring(0, 100)}...
              </p>

              <Link
                href={`/attractions/${item.id}`}
                className="inline-block text-blue-600 font-medium hover:underline mt-2"
              >
                Read More →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
