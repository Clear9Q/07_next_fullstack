"use client";
import { useEffect, useState } from "react";

export default function DetailPage({ params }) {
  const { id } = params;

  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch(`/api/attractions/${id}`)
      .then((res) => res.json())
      .then((json) => setItem(json));
  }, [id]);

  if (!item) return <div>Loading...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{item.name}</h1>
      <img
        src={item.coverimage}
        width={350}
        alt={item.name}
        style={{ borderRadius: "8px" }}
      />
      <p style={{ marginTop: "20px" }}>{item.detail}</p>

      <p>Latitude: {item.latitude}</p>
      <p>Longitude: {item.longitude}</p>
    </div>
  );
}
