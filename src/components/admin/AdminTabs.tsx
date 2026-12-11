"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/admin", label: "문의 관리" },
  { href: "/admin/clients", label: "고객 관리" },
];

export function AdminTabs() {
  const path = usePathname();
  const active = path.startsWith("/admin/clients") ? "/admin/clients" : "/admin";
  return (
    <nav className="admin-tabs" aria-label="관리자 메뉴">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href} aria-current={t.href === active ? "page" : undefined}>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
