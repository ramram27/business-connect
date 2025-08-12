"use client";
import { useState, useEffect } from "react";
import BuyerCard from "./BuyerCard";

export default function Dashboard() {
  const [buyers, setBuyers] = useState([]);

  useEffect(() => {
    // static sample data
    setBuyers([
      {
        id: 1,
        name: "ACME Partners",
        industry: "SaaS",
        location: "San Francisco, CA",
        budget: "$1M-$5M",
        tagline: "Scaling platforms with strong retention",
      },
      {
        id: 2,
        name: "Lumen Ventures",
        industry: "Ecommerce",
        location: "Seattle, WA",
        budget: "$200k-$1M",
        tagline: "Niche marketplaces with repeat buyers",
      },
      {
        id: 3,
        name: "Lumen2 Ventures",
        industry: "Ecommerce",
        location: "Seattle, WA",
        budget: "$200k-$1M",
        tagline: "Niche marketplaces with repeat buyers",
      },
      {
        id: 4,
        name: "Lumen4 Ventures",
        industry: "Ecommerce",
        location: "Seattle, WA",
        budget: "$200k-$1M",
        tagline: "Niche marketplaces with repeat buyers",
      },
      {
        id: 5,
        name: "Lumen5 Ventures",
        industry: "Ecommerce",
        location: "Seattle, WA",
        budget: "$200k-$1M",
        tagline: "Niche marketplaces with repeat buyers",
      },
      {
        id: 6,
        name: "Lumen6 Ventures",
        industry: "Ecommerce",
        location: "Seattle, WA",
        budget: "$200k-$1M",
        tagline: "Niche marketplaces with repeat buyers",
      },
    ]);
  }, []);

  function accept(id) {
    setBuyers((b) => b.filter((x) => x.id !== id));
  }
  function reject(id) {
    setBuyers((b) => b.filter((x) => x.id !== id));
  }

  return (
    <main className="p-6 max-w-7xl mx-auto">
      <h2 className="text-2xl font-semibold">Discover Buyers</h2>
      <p className="text-sm text-slate-500">
        Sellers review buyer profiles and accept matches
      </p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {buyers.map((b) => (
          <BuyerCard
            key={b.id}
            buyer={b}
            onAccept={() => accept(b.id)}
            onReject={() => reject(b.id)}
          />
        ))}
      </div>
    </main>
  );
}
