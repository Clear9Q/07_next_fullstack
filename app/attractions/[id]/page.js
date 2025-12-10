"use client";
import { useEffect, useState } from "react";

export default function AttractionDetailPage({ params }) {
  const { id } = params;
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch(`/api/attractions/${id}`)
      .then((res) => res.json())
      .then((data) => setItem(data));
  }, [id]);

  if (!item) return <div className="text-center p-10">Loading...</div>;

  return (
    <div className="flex justify-center p-10 bg-gray-100 min-h-screen">
      <div className="max-w-xl bg-white shadow-xl rounded-2xl overflow-hidden">
        <img
          src={item.coverimage}
          alt={item.name}
          className="w-full h-64 object-cover"
        />

        <div className="p-6 space-y-4">
          <h1 className="text-3xl font-bold">{item.name}</h1>

          <p className="text-gray-600 leading-relaxed">{item.detail}</p>

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
            <div className="p-3 bg-gray-100 rounded-lg">
              <strong>Latitude</strong>
              <div>{item.latitude}</div>
            </div>
            <div className="p-3 bg-gray-100 rounded-lg">
              <strong>Longitude</strong>
              <div>{item.longitude}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
