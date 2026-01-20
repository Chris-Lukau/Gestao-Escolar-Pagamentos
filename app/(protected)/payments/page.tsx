// app/(protected)/payments/page.tsx
"use client";

import { AlertCircle, CheckCircle } from "lucide-react";

// MOCK TEMPORÁRIO — depois vem da API
const payments = [
  {
    id: "p1",
    student: "João Paulo",
    enrollment: "2024/2025",
    month: "Novembro",
    amount: 10000,
    status: "PENDENTE",
  },
  {
    id: "p2",
    student: "Maria Silva",
    enrollment: "2024/2025",
    month: "Outubro",
    amount: 10000,
    status: "PAGO",
  },
];

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Pagamentos</h1>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">Aluno</th>
              <th className="px-4 py-3 text-left">Ano Letivo</th>
              <th className="px-4 py-3 text-left">Mês</th>
              <th className="px-4 py-3 text-left">Valor</th>
              <th className="px-4 py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id} className="border-t">
                <td className="px-4 py-3">{payment.student}</td>
                <td className="px-4 py-3">{payment.enrollment}</td>
                <td className="px-4 py-3">{payment.month}</td>
                <td className="px-4 py-3">{payment.amount} Kz</td>
                <td className="px-4 py-3 flex items-center gap-1">
                  {payment.status === "PAGO" ? (
                    <CheckCircle size={16} className="text-green-600" />
                  ) : (
                    <AlertCircle size={16} className="text-red-600" />
                  )}
                  {payment.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
