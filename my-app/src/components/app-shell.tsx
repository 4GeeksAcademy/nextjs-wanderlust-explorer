"use client";

import type { ReactNode } from "react";
import { FavoritesProvider } from "@/context/favorites-context";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <FavoritesProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </FavoritesProvider>
  );
}
