"use client";
import { useEffect, useState } from "react";

export default function DetailPage({ params }) {
  const { id } = params;
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch(`/api/attractions/${id}`)
      .then((res) => res.json())
      .then(setItem);
  }, [id]);

  if (!item) return "Loading...";

  return (
    <div style={{ padding: 20 }}>
      <h1>{item.name}</h1>
      <img src={item.coverimage} width={350} />
      <p>{item.detail}</p>
      <p>Latitude: {item.latitude}</p>
      <p>Longitude: {item.longitude}</p>
    </div>
  );
}
