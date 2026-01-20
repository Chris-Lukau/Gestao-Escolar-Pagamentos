"use client";

import { Users, BookOpen, CreditCard, AlertCircle } from "lucide-react";

const stats = [
  { label: "Alunos Ativos", value: 320, icon: Users },
  { label: "Matrículas Ativas", value: 300, icon: BookOpen },
  { label: "Pagamentos Pagos", value: 255, icon: CreditCard },
  { label: "Pagamentos Pendentes", value: 45, icon: AlertCircle },
  
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-4"
          >
            <div className="p-3 bg-gray-100 rounded-lg">
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
