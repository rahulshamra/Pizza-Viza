"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";

const LoginPage = () => {
  const [form, setForm] = useState({ Username: "", Password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "/";

    try {
      const res = await fetch(`${baseUrl}api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();

      if (result.success) {
        login(result.authToken, form.Username);
        toast.success("Logged in successfully!");
        router.push("/");
      } else {
        toast.error(result.message || "Invalid credentials. Please try again.");
      }
    } catch (error) {
      console.error("Login failed:", error);
      toast.error("Network error. Could not log in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page-background relative isolate flex h-[calc(92vh-3.5rem)] min-h-0 items-center justify-center overflow-hidden px-4 py-4 selection:bg-tomato selection:text-white">
      <div className="grid w-full max-w-6xl grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,1fr)_minmax(380px,440px)] md:gap-8 lg:gap-14">
        <section
          aria-labelledby="login-welcome"
          className="mx-auto hidden w-full max-w-xl rounded-ticket border border-flour/20 bg-char-deep/90 p-6 shadow-2xl backdrop-blur-md sm:p-9 md:block"
        >
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-tomato">
            Good food. Great company.
          </p>
          <h2
            id="login-welcome"
            className="font-display text-4xl uppercase leading-[1.05] tracking-wide text-flour sm:text-5xl"
          >
            Come hungry.
            <br />
            <span className="text-tomato">Leave happy.</span>
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-flour-dim sm:text-base">
            Your favorite slice is never far away. Sign in, find something
            delicious, and make tonight a little more special.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="rounded-full border border-flour/20 bg-flour/5 px-4 py-2 text-xs font-medium text-flour">
              Fresh from the oven
            </span>
            <span className="rounded-full border border-flour/20 bg-flour/5 px-4 py-2 text-xs font-medium text-flour">
              Made for sharing
            </span>
          </div>
        </section>

        <div className="ticket group relative mx-auto w-full max-w-[440px] overflow-hidden rounded-ticket border border-flour/25 bg-char-deep/95 p-5 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-tomato/40 sm:p-7 md:p-9">
          <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-tomato/10 blur-xl transition-all duration-500 group-hover:bg-tomato/20" />

          <div className="relative mb-8 flex items-center gap-4">
            <div className="stamp flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-tomato/40 bg-tomato/5 font-display text-xs text-tomato">
              PV
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-tomato">
                Your table is waiting
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold tracking-widest text-flour">
                WELCOME BACK
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-flour-dim">
                Sign in to get back to the good stuff.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="relative flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-username"
                className="ml-1 text-xs font-medium tracking-wide text-flour-dim"
              >
                Username
              </label>
              <input
                id="login-username"
                type="text"
                name="Username"
                value={form.Username}
                onChange={handleChange}
                placeholder="e.g., pizza_lover"
                required
                className="h-11 rounded-ticket border border-flour/20 bg-char-deep px-3.5 text-flour placeholder:text-flour-dim/70 outline-none transition-all duration-200 focus:border-tomato focus:ring-1 focus:ring-tomato"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-password"
                className="ml-1 text-xs font-medium tracking-wide text-flour-dim"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                name="Password"
                value={form.Password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="h-11 rounded-ticket border border-flour/20 bg-char-deep px-3.5 text-flour placeholder:text-flour-dim/70 outline-none transition-all duration-200 focus:border-tomato focus:ring-1 focus:ring-tomato"
              />
            </div>

            <div className="mt-3 flex flex-col items-stretch gap-3 sm:flex-row">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-11 flex-1 text-sm font-semibold tracking-wide text-white transition-transform active:scale-[0.98]"
              >
                {isSubmitting ? "Logging in…" : "Log in"}
              </Button>
              <Link
                href="/signup"
                className="flex h-11 flex-1 items-center justify-center rounded-ticket border border-flour/20 bg-flour/5 text-center text-sm font-medium text-flour transition-all duration-200 hover:border-tomato/50 hover:bg-tomato/10 hover:text-tomato"
              >
                Create an account
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;