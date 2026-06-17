"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { hoofdstukken } from "@/lib/hoofdstukken";
import { getProgress } from "@/lib/progress";
import { Menu, X, CheckCircle, Anchor } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [gelezen, setGelezen] = useState<number[]>([]);

  useEffect(() => {
    setGelezen(getProgress().gelezen);
  }, [pathname]);

  const navItems = [
    { href: "/", label: "Home", emoji: "🏠" },
    ...hoofdstukken.map((h) => ({
      href: `/hoofdstukken/${h.slug}`,
      label: h.titel,
      emoji: h.emoji,
      id: h.id,
    })),
    { href: "/quiz", label: "Eindquiz", emoji: "📝" },
    { href: "/glossarium", label: "Glossarium", emoji: "📚" },
    { href: "/voortgang", label: "Voortgang", emoji: "📊" },
  ];

  const NavContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-5 border-b border-slate-700">
        <Anchor className="text-teal-400 w-5 h-5 shrink-0" />
        <span className="font-bold text-white text-sm leading-tight">
          Driften in de Binnenvaart
        </span>
      </div>
      <nav className="flex-1 overflow-y-auto py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const isDone = "id" in item && gelezen.includes(item.id!);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-teal-600 text-white font-medium"
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              }`}
            >
              <span className="text-base shrink-0">{item.emoji}</span>
              <span className="flex-1 truncate">{item.label}</span>
              {isDone && (
                <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
              )}
            </Link>
          );
        })}
      </nav>
      <div className="px-4 py-3 border-t border-slate-700 text-xs text-slate-400">
        {gelezen.length}/{hoofdstukken.length} hoofdstukken gelezen
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 bg-slate-800 flex-col h-screen sticky top-0 overflow-hidden">
        <NavContent />
      </aside>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-slate-800 border-b border-slate-700 flex items-center gap-3 px-4 py-3">
        <button
          onClick={() => setOpen(true)}
          className="text-white p-1 rounded hover:bg-slate-700"
          aria-label="Menu openen"
        >
          <Menu className="w-5 h-5" />
        </button>
        <Anchor className="text-teal-400 w-5 h-5" />
        <span className="text-white font-semibold text-sm">
          Driften in de Binnenvaart
        </span>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setOpen(false)}
          />
          <div className="relative w-72 bg-slate-800 flex flex-col h-full shadow-xl">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-white p-1"
              aria-label="Menu sluiten"
            >
              <X className="w-5 h-5" />
            </button>
            <NavContent />
          </div>
        </div>
      )}
    </>
  );
}
