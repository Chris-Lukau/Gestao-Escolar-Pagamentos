// app/(protected)/enrollments/[id]/page.tsx
"use client";

import { QrCode, CheckCircle, AlertCircle } from "lucide-react";

// MOCK TEMPORÁRIO — depois vem da API
const enrollment = {
  id: "e1",
  student: "João Paulo",
  academic_year: "2024/2025",
  start_date: "2024-09-01",
  end_date: "2025-06-30",
  status: "ATIVA",
};

const payments = [
  { id: "p1", month: "Setembro", amount: 10000, status: "PAGO" },
  { id: "p2", month: "Outubro", amount: 10000, status: "PAGO" },
  { id: "p3", month: "Novembro", amount: 10000, status: "PENDENTE" },
  { id: "p4", month: "Dezembro", amount: 10000, status: "PENDENTE" },
];

export default function EnrollmentDetailPage() {
  return (
    <div className="space-y-8">
      {/* Cabeçalho */}
      <section className="bg-white rounded-xl shadow-sm p-6">
        <h1 className="text-2xl font-semibold mb-2">Detalhe da Matrícula</h1>
        <p className="text-sm text-gray-600">
          Aluno: <span className="font-medium">{enrollment.student}</span> • Ano
          Letivo: {enrollment.academic_year}
        </p>
      </section>

      {/* Informações */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">Período</p>
          <p className="font-medium">
            {enrollment.start_date} → {enrollment.end_date}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">Status</p>
          <p className="font-medium">{enrollment.status}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <QrCode />
          <span className="text-sm">QR Code vinculado ao aluno</span>
        </div>
      </section>

      {/* Pagamentos */}
      <section className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <h2 className="text-lg font-medium">Pagamentos Mensais</h2>

        <div className="overflow-hidden rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">Mês</th>
                <th className="px-4 py-2 text-left">Valor</th>
                <th className="px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id} className="border-t">
                  <td className="px-4 py-2">{payment.month}</td>
                  <td className="px-4 py-2">{payment.amount} Kz</td>
                  <td className="px-4 py-2 flex items-center gap-1">
                    {payment.status === "PAGO" ? (
                      <CheckCircle size={16} className="text-green-600" />
                    ) : (
                      <AlertCircle size={16} className="text-yellow-600" />
                    )}
                    {payment.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
