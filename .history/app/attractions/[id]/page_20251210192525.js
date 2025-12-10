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

  if (!item) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>{item.name}</h1>
      <img src={item.coverimage} width={350} style={{ borderRadius: 10 }} />
      <p style={{ marginTop: 20 }}>{item.detail}</p>

      <p>Latitude: {item.latitude}</p>
      <p>Longitude: {item.longitude}</p>
    </div>
  );
}
