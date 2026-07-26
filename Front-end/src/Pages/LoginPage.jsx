import React, { useState, useCallback, useMemo, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
import {
  FiUser,
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheckCircle,
  FiAlertCircle,
  FiLoader,
} from "react-icons/fi";

import authAPI from "../api/services/authAPI";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
      <FiAlertCircle className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | error
  const [authError, setAuthError] = useState("");

  const isMountedRef = useRef(true);
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const errors = useMemo(() => {
    const e = {};
    if (!form.email.trim()) {
      e.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      e.email = "Enter a valid email address.";
    }
    if (!form.password) {
      e.password = "Password is required.";
    } else if (form.password.length < 6) {
      e.password = "Password must be at least 6 characters.";
    }
    return e;
  }, [form.email, form.password]);

  const isValid = Object.keys(errors).length === 0;

  const handleChange = useCallback(
    (field) => (e) => {
      const value = e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (authError) setAuthError("");
    },
    [authError]
  );

  const handleBlur = useCallback(
    (field) => () => {
      setTouched((prev) => ({ ...prev, [field]: true }));
    },
    []
  );

  const submit = useCallback(
    async (credentials) => {
      setStatus("submitting");
      setAuthError("");
      try {
        const result = await authAPI.login(credentials);
        if (!isMountedRef.current) return;

        authAPI.saveSession(result);
        navigate(redirectTo, { replace: true });
      } catch (err) {
        if (!isMountedRef.current) return;

        const backendMessage =
          err.response?.data?.message ||
          Object.values(err.response?.data?.fieldErrors || {}).join(", ") ||
          "Email ama password-ku waa qalad.";

        setAuthError(backendMessage);
        setStatus("error");
      }
    },
    [navigate, redirectTo]
  );

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      setTouched({ email: true, password: true });
      if (!isValid || status === "submitting") return;
      submit({ email: form.email.trim(), password: form.password });
    },
    [isValid, status, form.email, form.password, submit]
  );

  const showEmailError = touched.email && errors.email;
  const showPasswordError = touched.password && errors.password;
  const isSubmitting = status === "submitting";

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-[#0B1220] px-8 pb-8 pt-10 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500">
            <HiOutlineBuildingOffice2 className="h-8 w-8 text-white" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-white">ABMS Enterprise</h1>
          <p className="mt-1 text-sm text-slate-400">Apartment Building Management System</p>
        </div>

        <form className="px-8 py-8" onSubmit={handleSubmit} noValidate>
          {authError && (
            <div
              role="alert"
              aria-live="assertive"
              className="mb-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
            >
              <FiAlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
              <span>{authError}</span>
            </div>
          )}

          <div className="mb-5">
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <div className="relative">
              <FiUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="name@company.com"
                value={form.email}
                onChange={handleChange("email")}
                onBlur={handleBlur("email")}
                aria-invalid={Boolean(showEmailError)}
                aria-describedby={showEmailError ? "email-error" : undefined}
                disabled={isSubmitting}
                className={`w-full rounded-xl border bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                  showEmailError ? "border-red-300 focus:ring-red-200" : "border-slate-200 focus:border-slate-400 focus:ring-slate-100"
                }`}
              />
            </div>
            <FieldError id="email-error" message={showEmailError ? errors.email : ""} />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="relative">
              <FiLock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange("password")}
                onBlur={handleBlur("password")}
                aria-invalid={Boolean(showPasswordError)}
                aria-describedby={showPasswordError ? "password-error" : undefined}
                disabled={isSubmitting}
                className={`w-full rounded-xl border bg-white py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                  showPasswordError ? "border-red-300 focus:ring-red-200" : "border-slate-200 focus:border-slate-400 focus:ring-slate-100"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                disabled={isSubmitting}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600 disabled:cursor-not-allowed"
              >
                {showPassword ? <FiEyeOff className="h-4 w-4" aria-hidden="true" /> : <FiEye className="h-4 w-4" aria-hidden="true" />}
              </button>
            </div>
            <FieldError id="password-error" message={showPasswordError ? errors.password : ""} />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1220] py-3 text-sm font-semibold text-white transition hover:bg-[#141f38] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <FiLoader className="h-4 w-4 animate-spin" aria-hidden="true" />
                Signing in…
              </>
            ) : (
              <>
                Sign In
                <FiCheckCircle className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}