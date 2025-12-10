"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AttractionsPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/api/attractions")
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Attractions</h1>

      {data.map((item) => (
        <div key={item.id} style={{ marginBottom: "40px" }}>
          <img
            src={item.coverimage}
            alt={item.name}
            width={200}
            style={{ borderRadius: "6px" }}
          />
          <h2>{item.name}</h2>
          <p>{item.detail}</p>
          <Link href={`/attractions/${item.id}`}>Read More</Link>
        </div>
      ))}
    </div>
  );
}
