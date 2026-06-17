import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Driften in de Binnenvaart",
  description:
    "Leermodule over het driften van binnenvaartschepen door wind — MBO Binnenvaart",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl">
      <body className="bg-slate-50 text-slate-800">
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 pt-14 md:pt-0">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
