"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AttractionsPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/api/attractions")
      .then((res) => res.json())
      .then(setData);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>All Attractions</h1>
      {data.map((item) => (
        <div key={item.id} style={{ marginBottom: 40 }}>
          <img src={item.coverimage} width={200} />
          <h2>{item.name}</h2>
          <p>{item.detail}</p>
          <Link href={`/attractions/${item.id}`}>Read more</Link>
        </div>
      ))}
    </div>
  );
}
