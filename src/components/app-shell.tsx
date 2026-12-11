"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BusFront, Home, IdCard, LogOut, PlusCircle, Receipt } from "lucide-react";
import { signOut } from "@/features/auth/actions";

const NAV_ITEMS = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/top-up", label: "Recargar", icon: PlusCircle },
  { href: "/metro", label: "Transporte", icon: BusFront },
  { href: "/history", label: "Historial", icon: Receipt },
  { href: "/identity", label: "Cédula", icon: IdCard },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Navigation Rail / Sidebar para Tablet y PC */}
      <aside className="hidden md:flex md:w-64 md:shrink-0 md:flex-col md:justify-between border-r border-[#e0e3e7] bg-white p-4 dark:border-[#2e323d] dark:bg-[#1a1d24]">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2.5 px-3 py-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b57d0] text-sm font-bold text-white dark:bg-[#a8c7fa] dark:text-[#062e6f]">
              RD
            </span>
            <div>
              <p className="text-base font-semibold leading-tight">RD Conecta</p>
              <p className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Billetera y transporte</p>
            </div>
          </Link>

          <nav aria-label="Navegación principal" className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`tactile flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#d3e3fd] text-[#041e49] dark:bg-[#004a77] dark:text-[#c2e7ff]"
                      : "text-[#444746] hover:bg-[#f0f4f9] dark:text-[#c4c7c5] dark:hover:bg-[#232730]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <form action={signOut}>
          <button
            type="submit"
            className="tactile flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium text-[#444746] hover:bg-[#f0f4f9] dark:text-[#c4c7c5] dark:hover:bg-[#232730]"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span>Cerrar sesión</span>
          </button>
        </form>
      </aside>

      {/* Top App Bar para Mobile */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#e0e3e7] bg-white px-4 py-3 md:hidden dark:border-[#2e323d] dark:bg-[#1a1d24]">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0b57d0] text-xs font-bold text-white dark:bg-[#a8c7fa] dark:text-[#062e6f]">
            RD
          </span>
          <span className="text-base font-semibold">RD Conecta</span>
        </Link>
        <form action={signOut}>
          <button
            type="submit"
            className="tactile inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#444746] hover:bg-[#f0f4f9] dark:text-[#c4c7c5] dark:hover:bg-[#232730]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Salir
          </button>
        </form>
      </header>

      {/* Contenido principal responsive */}
      <main className="flex-1 px-4 py-6 pb-24 sm:px-6 md:px-8 md:py-8 md:pb-8">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </main>

      {/* Bottom Navigation Bar para Mobile (Material 3) */}
      <nav
        aria-label="Navegación móvil"
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-[#e0e3e7] bg-white px-1 py-1.5 md:hidden dark:border-[#2e323d] dark:bg-[#1a1d24]"
      >
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="tactile flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-medium"
            >
              <span
                className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                  active
                    ? "bg-[#d3e3fd] text-[#041e49] dark:bg-[#004a77] dark:text-[#c2e7ff]"
                    : "text-[#444746] dark:text-[#c4c7c5]"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span
                className={
                  active
                    ? "text-[#041e49] dark:text-[#c2e7ff]"
                    : "text-[#5f6368] dark:text-[#9aa0a6]"
                }
              >
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

