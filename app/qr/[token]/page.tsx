// app/qr/[token]/page.tsx

// ⚠️ Página PÚBLICA
// NÃO usa layout protegido
// NÃO permite edição

import { CheckCircle, AlertCircle } from "lucide-react";

// MOCK TEMPORÁRIO — depois vem da API via token
const qrData = {
  student: {
    name: "João Paulo",
    document: "123456789",
  },
  enrollment: {
    academic_year: "2024/2025",
    status: "ATIVA",
  },
  payments: [
    { month: "Setembro", amount: 10000, status: "PAGO" },
    { month: "Outubro", amount: 10000, status: "PAGO" },
    { month: "Novembro", amount: 10000, status: "PENDENTE" },
    { month: "Dezembro", amount: 10000, status: "PENDENTE" },
  ],
};

export default function QrPublicPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-sm p-6 space-y-6">
        {/* Cabeçalho */}
        <header className="text-center">
          <h1 className="text-xl font-semibold">Situação Financeira</h1>
          <p className="text-sm text-gray-500">Consulta via QR Code</p>
        </header>

        {/* Dados do aluno (mínimos) */}
        <section className="text-sm space-y-1">
          <p>
            <span className="text-gray-500">Aluno:</span> {qrData.student.name}
          </p>
          <p>
            <span className="text-gray-500">Documento:</span>{" "}
            {qrData.student.document}
          </p>
          <p>
            <span className="text-gray-500">Ano Letivo:</span>{" "}
            {qrData.enrollment.academic_year}
          </p>
        </section>

        {/* Pagamentos */}
        <section className="space-y-3">
          <h2 className="text-sm font-medium">Pagamentos</h2>

          <div className="space-y-2">
            {qrData.payments.map((payment) => (
              <div
                key={payment.month}
                className="flex items-center justify-between border rounded-lg px-3 py-2"
              >
                <span className="text-sm">{payment.month}</span>
                <div className="flex items-center gap-2 text-sm">
                  <span>{payment.amount} Kz</span>
                  {payment.status === "PAGO" ? (
                    <CheckCircle size={16} className="text-green-600" />
                  ) : (
                    <AlertCircle size={16} className="text-red-600" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Aviso legal */}
        <footer className="text-xs text-gray-500 text-center pt-4 border-t">
          Esta página é apenas para consulta. Para mais informações, contacte a
          secretaria da escola.
        </footer>
      </div>
    </div>
  );
}
