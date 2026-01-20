"use client";

import Link from "next/link";
import {
  Home,
  Users,
  BookOpen,
  CreditCard,
  BarChart,
  Settings,
} from "lucide-react";

const menu = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: Home,
    roles: ["ADMIN", "SECRETARIA"],
  },
  {
    label: "Alunos",
    href: "/students",
    icon: Users,
    roles: ["ADMIN", "SECRETARIA"],
  },
  {
    label: "Matrículas",
    href: "/enrollments",
    icon: BookOpen,
    roles: ["ADMIN", "SECRETARIA"],
  },
  {
    label: "Pagamentos",
    href: "/payments",
    icon: CreditCard,
    roles: ["ADMIN", "SECRETARIA"],
  },
  { label: "Relatórios", href: "/reports", icon: BarChart, roles: ["ADMIN"] },
  {
    label: "Configurações",
    href: "/settings",
    icon: Settings,
    roles: ["ADMIN"],
  },
];

export default function Sidebar() {
  const userRole = "ADMIN"; // mock temporário

  return (
    <aside className="w-64 bg-white border-r">
      <div className="p-4 font-bold text-lg">Gestão Escolar</div>
      <nav className="flex flex-col gap-1">
        {menu
          .filter((item) => item.roles.includes(userRole))
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100"
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
      </nav>
    </aside>
  );
}
