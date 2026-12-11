"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { setClientCookie } from "@/lib/cookies/cookies";

const AdminLoginPage = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();

      if (result.success) {
        setClientCookie("adminToken", result.token);
        toast.success("Welcome back, Admin!");
        router.push("/admin");
      } else {
        toast.error(result.message || "Invalid credentials.");
      }
    } catch {
      toast.error("Network error. Could not log in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="admin-auth-background relative isolate flex h-full min-h-0 items-center justify-center overflow-hidden px-4 py-3 selection:bg-tomato selection:text-white">
  
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-tomato/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm">
 
        <div className="admin-login-brand mb-4 flex flex-col items-center">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-tomato/50 bg-tomato/5 text-sm font-bold text-tomato">
            PV
          </div>
        
        
          <span className="mt-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-tomato border border-tomato/30 bg-tomato/10 px-4 py-1 rounded-full shadow-sm shadow-tomato/5">
            Admin Portal
          </span>
        </div>

        {/* Card */}
        <div className="admin-login-card bg-char-deep/90 backdrop-blur-md border border-flour/20 rounded-ticket p-6 shadow-2xl relative overflow-hidden group hover:border-tomato/40 transition-all duration-300">
          {/* Corner glow */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-tomato/10 rounded-full blur-2xl pointer-events-none group-hover:bg-tomato/15 transition-all duration-500" />

         
          <p className="admin-login-intro text-xs text-flour-dim tracking-wider text-center mb-4">
            Enter your admin credentials to continue
          </p>

          <form onSubmit={handleSubmit} className="admin-login-form flex flex-col gap-3">
            {/* Username */}
            <div className="flex flex-col gap-1.5">
           
              <label className="text-xs font-medium text-flour-dim tracking-wide ml-1">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="admin"
                required
                autoComplete="username"
             
                className="admin-login-input h-11 px-3.5 rounded-ticket bg-char-deep border border-flour/20 text-flour placeholder:text-flour-dim/60 focus:border-tomato focus:ring-1 focus:ring-tomato outline-none transition-all duration-200 text-sm"
              />
            </div>

     
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-flour-dim tracking-wide ml-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
              
                  className="admin-login-input w-full h-11 px-3.5 pr-10 rounded-ticket bg-char-deep border border-flour/20 text-flour placeholder:text-flour-dim/60 focus:border-tomato focus:ring-1 focus:ring-tomato outline-none transition-all duration-200 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
     
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-flour-dim hover:text-flour transition-colors text-xs"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "HL" : "SH"}
                </button>
              </div>
            </div>


            <button
              type="submit"
              disabled={isSubmitting}
              className="admin-login-submit mt-2 h-11 w-full bg-tomato text-white text-sm font-semibold rounded-ticket hover:bg-tomato-dark active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed tracking-wide shadow-md shadow-tomato/10"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in…
                </span>
              ) : (
                "Sign in to Admin"
              )}
            </button>
          </form>

      
          <p className="admin-login-foot mt-4 text-center text-[10px] text-flour-dim tracking-wide">
            Restricted access · PizaViza internal only
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;