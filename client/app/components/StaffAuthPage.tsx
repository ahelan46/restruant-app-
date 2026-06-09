"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  UtensilsCrossed,
} from "lucide-react";
import InputField from "./InputField";
import Loader from "./Loader";
import { authService } from "../lib/authService";
import { useToast } from "./Toast";
import { getRoleHomePath } from "../lib/authRoutes";

const iconProps = { className: "h-4 w-4", strokeWidth: 1.5 as const };

interface StaffAuthPageProps {
  defaultMode?: "login";
}

const StaffAuthPage: React.FC<StaffAuthPageProps> = () => {
  const [loginRole, setLoginRole] = useState<"admin" | "manager" | "employee">("admin");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { success, error, ToastContainer } = useToast();
  const errorRef = React.useRef(error);

  useEffect(() => {
    errorRef.current = error;
  }, [error]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // ── Validation ──────────────────────────────────────────────────────────────
  const validateLogin = () => {
    const e: Record<string, string> = {};
    if (!formData.email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = "Enter a valid email address";
    if (!formData.password) e.password = "Password is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ── Handlers ─────────────────────────────────────────────────────────────────
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateLogin()) return;
    setIsLoading(true);
    try {
      const response = await authService.loginWithEmail(formData.email, formData.password);
      
      if (response.success) {
        const actualRole = authService.getUserRole() || loginRole;
        success("Signed in", `Welcome back to Pinesphere POS`);

        const params = new URLSearchParams(window.location.search);
        const next = params.get("next");
        setTimeout(() => {
          window.location.href =
            next && next.startsWith("/") ? next : getRoleHomePath(actualRole);
        }, 900);
      } else {
        error("Sign in failed", response.error || "Invalid credentials");
      }

    } catch {
      error("Sign in failed", "Something went wrong. Please try again");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="flex min-h-screen bg-[var(--color-bg-primary)] font-[family-name:var(--font-ui)]">

        {/* ── Sidebar ── */}
        <aside className="hidden w-[40%] flex-shrink-0 flex-col border-r border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-10 md:flex">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
            <UtensilsCrossed className="h-6 w-6 text-[var(--color-accent)]" strokeWidth={1.5} />
          </div>
          <h2 className="text-[length:var(--text-2xl)] font-semibold tracking-tight text-[var(--color-text-primary)]">
            Staff Portal
          </h2>
          <p className="mt-2 text-[length:var(--text-base)] text-[var(--color-text-secondary)]">
            Restaurant management dashboard for administrators and staff.
          </p>
        </aside>

        {/* ── Main ── */}
        <main className="flex min-h-screen w-full flex-1 flex-col justify-center overflow-y-auto px-6 py-10 md:px-16 lg:px-24">
          <div className="mx-auto w-full max-w-md">

            {/* Heading */}
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-bg-secondary)] md:hidden">
                <UtensilsCrossed className="h-5 w-5 text-[var(--color-accent)]" strokeWidth={1.5} />
              </div>
              <h1 className="text-[length:var(--text-xl)] font-semibold text-[var(--color-text-primary)]">
                {loginRole === "admin" ? "Admin Sign in" : loginRole === "manager" ? "Manager Sign in" : "Employee Sign in"}
              </h1>
            </div>

            <AnimatePresence mode="wait">

              {/* ── Login form ── */}
              <motion.form
                key="login-form"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.18 }}
                onSubmit={handleLoginSubmit}
                noValidate
              >
                <div className="mb-6 flex overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-1">
                  <button
                    type="button"
                    onClick={() => setLoginRole("admin")}
                    className={`flex-1 rounded-md py-2 text-sm font-semibold transition ${
                      loginRole === "admin"
                        ? "bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] shadow-sm"
                        : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                    }`}
                  >
                    Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginRole("manager")}
                    className={`flex-1 rounded-md py-2 text-sm font-semibold transition ${
                      loginRole === "manager"
                        ? "bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] shadow-sm"
                        : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                    }`}
                  >
                    Manager
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginRole("employee")}
                    className={`flex-1 rounded-md py-2 text-sm font-semibold transition ${
                      loginRole === "employee"
                        ? "bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] shadow-sm"
                        : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                    }`}
                  >
                    Employee
                  </button>
                </div>
                <div className="space-y-1">
                  <InputField
                    type="email"
                    name="email"
                    placeholder="you@restaurant.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    icon={<Mail {...iconProps} />}
                    error={errors.email}
                    autoComplete="email"
                  />
                  <div className="relative">
                    <InputField
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleInputChange}
                      icon={<Lock {...iconProps} />}
                      error={errors.password}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-2.5 text-[var(--color-text-muted)]"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff {...iconProps} /> : <Eye {...iconProps} />}
                    </button>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between">
                  <label className="flex items-center gap-2 text-[length:var(--text-sm)] text-[var(--color-text-secondary)]">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                      className="h-4 w-4 accent-[var(--color-accent)]"
                    />
                    Remember me
                  </label>
                  <a href="/forgot-password" className="text-[length:var(--text-sm)] text-[var(--color-blue)] hover:underline">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[var(--color-accent)] font-semibold text-[var(--color-text-inverse)] transition duration-150 hover:bg-[var(--color-accent-hover)] active:scale-[0.97] disabled:opacity-40"
                >
                  {isLoading ? <Loader /> : (<>Sign in <ArrowRight {...iconProps} /></>)}
                </button>
              </motion.form>
            </AnimatePresence>

          </div>
        </main>
      </div>
    </>
  );
};

export default StaffAuthPage;
