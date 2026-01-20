"use client";

export default function Header() {
  return (
    <header className="h-14 bg-white border-b flex items-center justify-between px-6">
      <span className="font-medium">Escola Exemplo</span>
      <button className="text-sm text-red-600">Sair</button>
    </header>
  );
}
