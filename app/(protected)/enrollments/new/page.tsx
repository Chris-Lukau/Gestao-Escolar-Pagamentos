// app/(protected)/enrollments/new/page.tsx
"use client";

import { useState } from "react";
import { Calendar, User, CreditCard } from "lucide-react";

// MOCKS TEMPORÁRIOS — depois vêm da API
const students = [
  { id: "1", name: "João Paulo" },
  { id: "2", name: "Maria Silva" },
];

const paymentPlans = [
  { id: "p1", name: "Plano Mensal", monthly_value: 10000 },
  { id: "p2", name: "Plano Integral", monthly_value: 15000 },
];

export default function NewEnrollmentPage() {
  const [studentId, setStudentId] = useState("");
  const [planId, setPlanId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Aqui depois entra a chamada à API
    console.log({ studentId, planId, startDate, endDate });
  }

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-semibold">Nova Matrícula</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-sm p-6 space-y-6"
      >
        {/* Aluno */}
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <User size={16} /> Aluno
          </label>
          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            required
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="">Selecione o aluno</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name}
              </option>
            ))}
          </select>
        </div>

        {/* Plano */}
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <CreditCard size={16} /> Plano de Pagamento
          </label>
          <select
            value={planId}
            onChange={(e) => setPlanId(e.target.value)}
            required
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="">Selecione o plano</option>
            {paymentPlans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.name} — {plan.monthly_value} Kz
              </option>
            ))}
          </select>
        </div>

        {/* Datas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Calendar size={16} /> Data de Início
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Calendar size={16} /> Data de Término
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
        </div>

        {/* Aviso importante */}
        <div className="bg-gray-50 border rounded-lg p-4 text-sm text-gray-600">
          Ao criar a matrícula, o sistema irá gerar automaticamente os
          pagamentos mensais com base no calendário letivo da escola.
        </div>

        {/* Ações */}
        <div className="flex justify-end gap-3">
          <button
            type="submit"
            className="bg-black text-white px-6 py-2 rounded-lg"
          >
            Criar Matrícula
          </button>
        </div>
      </form>
    </div>
  );
}
