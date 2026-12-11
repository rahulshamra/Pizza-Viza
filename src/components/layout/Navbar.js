"use client";
import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useSelector } from "react-redux";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { deleteClientCookie, getClientCookie } from "@/lib/cookies/cookies";
import { ShoppingBag, User, LogOut, LogIn, UserPlus, ClipboardList, Sun, Moon } from "lucide-react";

const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, username, logout } = useAuth();
  const cartItems = useSelector((state) => state.cart.items);
  const [isHovered, setIsHovered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasToken, setHasToken] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const cartCount = cartItems?.reduce((total, item) => total + item.qty, 0) || 0;

  useEffect(() => {
    const token = getClientCookie("userToken");
    setHasToken(!!token || isAuthenticated);
  }, [pathname, isAuthenticated]);

  const handleLogout = () => {
    deleteClientCookie("userToken");
    logout();
    setMenuOpen(false);
    router.push("/login");
  };

  const isActive = (href) => href === pathname;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-char-deep/90 backdrop-blur-md border-b border-flour/10 flex items-center px-5 sm:px-8 gap-4">

        {/* Logo — same dimensions, font thoda bada */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="stamp w-8 h-8 text-tomato text-xs font-display tracking-tight shrink-0 transition-transform group-hover:rotate-12">
            PV
          </div>
          <span className="font-display text-base sm:text-xl tracking-widest text-flour group-hover:text-tomato transition-colors">
            PizaViza
          </span>
        </Link>

        <div className="h-4 w-px bg-flour/10 flex-shrink-0" />

        {/* Right side */}
        <div className="ml-auto flex items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center justify-center w-8 h-8 rounded-full border border-flour/15 text-flour-dim hover:text-tomato hover:border-tomato/40 transition-colors"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {hasToken ? (
            <>
              {/* Cart */}
              <Link
                href="/cart"
                className="relative flex items-center gap-1.5 font-body text-xs sm:text-sm tracking-wide text-flour-dim hover:text-tomato transition-colors group pr-1.5"
              >
                <ShoppingBag size={17} className="group-hover:animate-bounce shrink-0" />
                <span className="hidden sm:inline relative">
                  Cart
                  {/* Gray Circle for Desktop: Placed nicely right after 'Cart' text */}
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-3.5 flex items-center justify-center w-4 h-4 rounded-full bg-neutral-600 text-[9px] font-mono font-bold text-white leading-none">
                      {cartCount}
                    </span>
                  )}
                </span>

                {/* Gray Circle for Mobile: Shows over the icon when text is hidden */}
                {cartCount > 0 && (
                  <span className="sm:hidden absolute -top-1 right-0 flex items-center justify-center w-3.5 h-3.5 rounded-full bg-neutral-600 text-[8px] font-mono font-bold text-white leading-none">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Orders */}
              <Link
                href="/orders"
                className={`hidden md:flex items-center gap-1.5 font-body text-sm tracking-wide transition-colors ${
                  isActive("/orders") ? "text-tomato" : "text-flour-dim hover:text-tomato"
                }`}
              >
                <ClipboardList size={17} className="shrink-0" />
                <span>Orders</span>
              </Link>

              {/* Profile dropdown */}
              <div
                className="relative hidden md:block"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <button className="flex items-center justify-center w-8 h-8 rounded-full bg-tomato/10 border border-tomato/30 text-tomato hover:bg-tomato hover:text-flour transition-all duration-300">
                  <User size={15} />
                </button>

                <div
                  className={`absolute right-0 top-full mt-2 w-44 bg-char-deep border border-flour/10 rounded-ticket p-1.5 shadow-2xl transition-all duration-200 origin-top-right z-50 flex flex-col gap-0.5 ${
                    isHovered
                      ? "opacity-100 scale-100 translate-y-0 visible"
                      : "opacity-0 scale-95 -translate-y-2 invisible"
                  }`}
                >
                  <div className="px-3 py-2 border-b border-flour/10 mb-1">
                    <p className="text-[9px] font-mono uppercase tracking-widest text-flour-dim">
                      Signed in as
                    </p>
                    <p className="text-sm font-display tracking-wide text-flour truncate mt-0.5">
                      {username || "Guest"}
                    </p>
                  </div>

                  <Link
                    href="/admin/login"
                    className="flex items-center gap-2 px-3 py-2 text-xs font-body tracking-wide text-flour-dim hover:text-tomato hover:bg-tomato/5 rounded-md transition-all group"
                  >
                    <div className="w-4 h-4 rounded-full bg-tomato/15 border border-tomato/30 flex items-center justify-center text-[8px] font-bold text-tomato group-hover:bg-tomato group-hover:text-flour transition-colors shrink-0">
                      A
                    </div>
                    <span>Admin Panel</span>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-body tracking-wide text-left text-flour-dim hover:text-tomato hover:bg-tomato/5 rounded-md transition-all group border-t border-flour/10 mt-0.5"
                  >
                    <LogOut size={12} className="shrink-0 group-hover:text-tomato transition-colors" />
                    <span>Log Out</span>
                  </button>
                </div>
              </div>

              {/* Hamburger — mobile only */}
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="md:hidden flex flex-col gap-[3px] p-1.5 text-flour-dim hover:text-flour transition-colors"
                aria-label="Toggle menu"
              >
                <span className={`block w-4 h-0.5 bg-current transition-all ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                <span className={`block w-4 h-0.5 bg-current transition-all ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`block w-4 h-0.5 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="flex items-center gap-1.5 font-body text-sm tracking-wide text-flour-dim hover:text-tomato transition-colors"
              >
                <LogIn size={15} />
                <span>Log in</span>
              </Link>

              <Link
                href="/signup"
                className="flex items-center gap-1.5 font-body text-sm tracking-wide bg-tomato hover:bg-tomato-dark text-flour font-semibold px-3.5 py-1.5 rounded-ticket transition-all"
              >
                <UserPlus size={15} />
                <span>Sign up</span>
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Mobile menu */}
      {hasToken && menuOpen && (
        <div className="fixed top-14 left-0 right-0 z-40 bg-char-deep/95 backdrop-blur-md border-b border-flour/10 md:hidden">
          <nav className="flex flex-col py-2 px-5 gap-1">
            <div className="px-2 py-2 mb-1 border-b border-flour/10">
              <p className="text-[9px] font-mono uppercase tracking-widest text-flour-dim">Signed in as</p>
              <p className="text-sm font-display tracking-wide text-flour truncate mt-0.5">{username || "Guest"}</p>
            </div>

            <Link
              href="/orders"
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-2.5 px-2 py-2.5 rounded-ticket font-body text-sm tracking-wide transition-all ${
                isActive("/orders")
                  ? "bg-tomato/10 text-flour border border-tomato/20"
                  : "text-flour-dim hover:text-flour hover:bg-flour/[0.04]"
              }`}
            >
              <ClipboardList size={16} />
              Orders
            </Link>

            <Link
              href="/admin/login"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5 px-2 py-2.5 rounded-ticket font-body text-sm tracking-wide text-flour-dim hover:text-flour hover:bg-flour/[0.04]"
            >
              <div className="w-4 h-4 rounded-full bg-tomato/15 border border-tomato/30 flex items-center justify-center text-[8px] font-bold text-tomato shrink-0">
                A
              </div>
              Admin Panel
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2.5 px-2 py-2.5 mt-1 mb-1 bg-tomato/10 text-tomato font-body text-sm tracking-wide font-semibold rounded-ticket border border-tomato/20"
            >
              <LogOut size={15} />
              Log Out
            </button>
          </nav>
        </div>
      )}

      <div className="h-14" />
    </>
  );
};

export default Navbar;