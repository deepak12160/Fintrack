"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [transactions, setTransactions] = useState<any[]>([]);

  const fetchTransactions = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/transactions", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setTransactions(data);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      {transactions.map((t, i) => (
        <div key={i}>
          ₹{t.amount} - {t.description}
        </div>
      ))}
    </div>
  );
}