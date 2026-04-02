"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import AddTransactionForm from "@/components/transactions/AddTransactionForm";
import TransactionList from "@/components/transactions/TransactionList";
import SpendingDashboard from "@/components/dashboard/SpendingDashboard";

interface Transaction {
  id: string;
  amount: number;
  description: string;
  date: string;
}

export default function Dashboard() {
  const [data, setData] = useState<Transaction[]>([]);

  const fetchData = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/transactions`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const d = await res.json();
    setData(d);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <ProtectedRoute>
      <h2>Dashboard</h2>
      <SpendingDashboard data={data} />
      <AddTransactionForm refresh={fetchData} />
      <TransactionList data={data} />
    </ProtectedRoute>
  );
}