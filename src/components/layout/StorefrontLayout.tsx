import { Outlet, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export function StorefrontLayout() {
  const isHome = useLocation().pathname === "/";

  return (
    <div className={cn("flex min-h-screen flex-col bg-slate-50", isHome && "theme-night")}>
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
