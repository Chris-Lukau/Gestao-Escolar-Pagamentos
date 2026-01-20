// app/(protected)/students/[id]/page.tsx
"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

// MOCK TEMPORÁRIO — depois vem da API
const student = {
  id: "1",
  name: "João Paulo",
  document: "123456789",
  birth_date: "2012-05-10",
  active: true,
};

const enrollments = [
  {
    id: "e1",
    year: "2024/2025",
    status: "ATIVA",
    start_date: "2024-10-01",
    end_date: "2025-06-30",
  },
];
// *123*2*4*2*1#
export default function StudentDetailPage() {
  return (
    <div className="space-y-8">
      {/* Dados do aluno */}
      <section className="bg-white rounded-xl shadow-sm p-6">
        <h1 className="text-2xl font-semibold mb-4">Detalhes do Aluno</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Nome</span>
            <p className="font-medium">{student.name}</p>
          </div>
          <div>
            <span className="text-gray-500">Documento</span>
            <p className="font-medium">{student.document}</p>
          </div>
          <div>
            <span className="text-gray-500">Data de Nascimento</span>
            <p className="font-medium">{student.birth_date}</p>
          </div>
          <div>
            <span className="text-gray-500">Status</span>
            <p className="font-medium">
              {student.active ? "Ativo" : "Inativo"}
            </p>
          </div>
        </div>
      </section>

      {/* Matrículas */}
      <section className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Matrículas</h2>
          <Link
            href="/enrollments/new"
            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg"
          >
            <Plus size={16} />
            Nova matrícula
          </Link>
        </div>

        {enrollments.length === 0 ? (
          <p className="text-sm text-gray-500">Nenhuma matrícula registrada.</p>
        ) : (
          <div className="overflow-hidden rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left">Ano Letivo</th>
                  <th className="px-4 py-2 text-left">Início</th>
                  <th className="px-4 py-2 text-left">Fim</th>
                  <th className="px-4 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.map((enrollment) => (
                  <tr key={enrollment.id} className="border-t">
                    <td className="px-4 py-2">{enrollment.year}</td>
                    <td className="px-4 py-2">{enrollment.start_date}</td>
                    <td className="px-4 py-2">{enrollment.end_date}</td>
                    <td className="px-4 py-2">{enrollment.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
