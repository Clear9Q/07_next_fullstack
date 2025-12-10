"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AttractionsListPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("/api/attractions")
      .then((res) => res.json())
      .then((data) => setItems(data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>All Attractions</h1>

      {items.map((item) => (
        <div key={item.id} style={{ marginBottom: 30 }}>
          <img src={item.coverimage} width={200} style={{ borderRadius: 10 }} />
          <h2>{item.name}</h2>
          <p>{item.detail}</p>
          <Link href={`/attractions/${item.id}`}>View Detail</Link>
        </div>
      ))}
    </div>
  );
}
