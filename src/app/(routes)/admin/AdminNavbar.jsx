"use client";
import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { LogOut, Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { deleteClientCookie, getClientCookie } from "@/lib/cookies/cookies";

// ── Nav links defined here so both desktop & mobile can use them ──────────────

const AdminNavbar = () => {
  const router   = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasToken, setHasToken] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const token = getClientCookie("adminToken");
    setHasToken(!!token);
  }, [pathname]);

  const handleLogout = () => {
    deleteClientCookie("adminToken"); // ✅ fix: string, not variable
    setHasToken(false);
    router.push("/admin/login");
  };

  const isActive = (href) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <>
      {/* ── Top bar ── */}
      <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-char-deep/90 backdrop-blur-md border-b border-flour/10 flex items-center px-5 gap-4">

        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="stamp w-8 h-8 text-tomato text-xs font-display tracking-tight shrink-0 transition-transform group-hover:rotate-12">
            PV
          </div>
          <span className="font-display text-sm sm:text-xl tracking-wide group-hover:text-tomato transition-colors text-flour-dim">
            PIZAVIZA
          </span>
        </Link>

        {/* Divider */}
        <div className="h-5 w-px bg-flour/10 mx-1 flex-shrink-0" />

       

        {/* Right side */}
        <div className="ml-auto flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-flour/15 text-flour-dim transition-colors hover:border-tomato/40 hover:text-tomato"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Admin badge */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-char border border-flour/10 rounded-ticket">
            <div className="w-5 h-5 rounded-full bg-tomato/15 border border-tomato/30 flex items-center justify-center text-[8px] font-bold text-tomato">
              A
            </div>
            <span className="text-[13px] text-flour-dim">Admin</span>
          </div>

          {/* Logout */}
          {hasToken && (
            <button
              onClick={handleLogout}
              className="flex min-h-10 items-center gap-1.5 rounded-ticket border border-flour/10 px-2.5 py-1.5 text-xs text-flour-dim transition-all group hover:border-tomato/30 hover:text-tomato sm:px-3"
              aria-label="Log out"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          )}

          {/* Mobile hamburger */}
          {hasToken && (
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden flex flex-col gap-1 p-1.5 text-flour-dim hover:text-flour transition-colors"
              aria-label="Toggle menu"
            >
              <span className={`block w-4 h-0.5 bg-current transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
              <span className={`block w-4 h-0.5 bg-current transition-all ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-4 h-0.5 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
            </button>
          )}
        </div>
      </header>

      {/* ── Mobile dropdown — only when open ── */}
      {hasToken && menuOpen && (
        <div className="fixed top-14 left-0 right-0 z-40 bg-char-deep/95 backdrop-blur-md border-b border-flour/10 md:hidden">
          <nav className="flex flex-col py-2 px-4 gap-1">
            {NAV_LINKS.map(({ href, label, icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-ticket text-sm font-medium transition-all ${
                  isActive(href)
                    ? "bg-tomato/10 text-flour border border-tomato/20"
                    : "text-flour-dim hover:text-flour hover:bg-flour/[0.04]"
                }`}
              >
                <span className="flex items-center">{icon}</span>
                {label}
              </Link>
            ))}
           
          </nav>
        </div>
      )}

      {/* Spacer */}
    
    </>
  );
};

export default AdminNavbar;