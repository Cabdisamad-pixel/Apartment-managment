import React, { useState, useCallback, useMemo, useRef, useEffect } from "react";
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

/**
 * ABMS Enterprise — Login Page
 * -----------------------------------------------------------------------
 * Advanced, production-style login screen.
 *
 * Features:
 *  - Controlled form with field-level + form-level validation
 *  - Async auth simulation (replace `authenticate` with your real API call)
 *  - Loading / disabled states, inline error messages, aria-live regions
 *  - Password show/hide toggle
 *  - "Remember me" persisted via in-memory state (no localStorage, per
 *    artifact sandbox rules — wire this to real storage in your app)
 *  - Demo account quick-fill (click to auto-populate + submit)
 *  - Keyboard accessible, focus-visible states, reduced-motion friendly
 *  - Defensive coding: no uncontrolled inputs, no stale closures, no
 *    unhandled promise rejections, cleanup on unmount
 * -----------------------------------------------------------------------
 */

// ---------------------------------------------------------------------------
// Config / mock data — swap DEMO_ACCOUNTS and authenticate() for real values
// ---------------------------------------------------------------------------

const DEMO_ACCOUNTS = [
  {
    label: "Building Admin",
    email: "admin@abms.demo",
    password: "Demo@1234",
    role: "admin",
  },
  {
    label: "Property Manager",
    email: "manager@abms.demo",
    password: "Demo@1234",
    role: "manager",
  },
  {
    label: "Front Desk",
    email: "frontdesk@abms.demo",
    password: "Demo@1234",
    role: "staff",
  },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simulated API call. Replace with a real fetch() to your auth endpoint.
function authenticate({ email, password }) {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      const account = DEMO_ACCOUNTS.find(
        (acc) => acc.email.toLowerCase() === email.toLowerCase()
      );

      if (!account) {
        reject(new Error("No account found with that email address."));
        return;
      }
      if (account.password !== password) {
        reject(new Error("Incorrect password. Please try again."));
        return;
      }
      resolve({
        token: "demo-token-" + Math.random().toString(36).slice(2),
        user: { email: account.email, role: account.role, label: account.label },
      });
    }, 900);

    // expose timeout so callers could cancel if needed (not used here but
    // demonstrates cleanup-safe async design)
    authenticate._lastTimeout = timeout;
  });
}

// ---------------------------------------------------------------------------
// Small presentational helpers
// ---------------------------------------------------------------------------

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600"
    >
      <FiAlertCircle className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [authError, setAuthError] = useState("");
  const [authedUser, setAuthedUser] = useState(null);

  const isMountedRef = useRef(true);
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // ---- Validation --------------------------------------------------------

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

  // ---- Handlers -----------------------------------------------------------

  const handleChange = useCallback((field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (authError) setAuthError("");
  }, [authError]);

  const handleBlur = useCallback((field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }, []);

  const submit = useCallback(
    async (credentials) => {
      setStatus("submitting");
      setAuthError("");
      try {
        const result = await authenticate(credentials);
        if (!isMountedRef.current) return;
        setAuthedUser(result.user);
        setStatus("success");
      } catch (err) {
        if (!isMountedRef.current) return;
        setAuthError(err.message || "Sign in failed. Please try again.");
        setStatus("error");
      }
    },
    []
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

  const handleDemoLogin = useCallback(
    (account) => {
      setForm({ email: account.email, password: account.password });
      setTouched({ email: true, password: true });
      setAuthError("");
      if (status !== "submitting") {
        submit({ email: account.email, password: account.password });
      }
    },
    [status, submit]
  );

  const handleSignOut = useCallback(() => {
    setAuthedUser(null);
    setStatus("idle");
    setForm({ email: "", password: "" });
    setTouched({ email: false, password: false });
  }, []);

  const showEmailError = touched.email && errors.email;
  const showPasswordError = touched.password && errors.password;
  const isSubmitting = status === "submitting";

  // ---- Success view ---------------------------------------------------------

  if (status === "success" && authedUser) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
            <FiCheckCircle className="h-7 w-7 text-emerald-600" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Signed in</h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back, <span className="font-medium text-slate-700">{authedUser.label}</span>.
          </p>
          <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
            Role: {authedUser.role}
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            className="mt-6 w-full rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  // ---- Login form ---------------------------------------------------------

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Header */}
        <div className="bg-[#0B1220] px-8 pb-8 pt-10 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500">
            <HiOutlineBuildingOffice2 className="h-8 w-8 text-white" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-white">ABMS Enterprise</h1>
          <p className="mt-1 text-sm text-slate-400">
            Apartment Building Management System
          </p>
        </div>

        {/* Form */}
        <form className="px-8 py-8" onSubmit={handleSubmit} noValidate>
          {/* Global auth error */}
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

          {/* Email */}
          <div className="mb-5">
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <div className="relative">
              <FiUser
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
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
                className={`w-full rounded-xl border bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                  showEmailError
                    ? "border-red-300 focus:ring-red-200"
                    : "border-slate-200 focus:border-slate-400 focus:ring-slate-100"
                }`}
              />
            </div>
            <FieldError id="email-error" message={showEmailError ? errors.email : ""} />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="relative">
              <FiLock
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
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
                className={`w-full rounded-xl border bg-white py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                  showPasswordError
                    ? "border-red-300 focus:ring-red-200"
                    : "border-slate-200 focus:border-slate-400 focus:ring-slate-100"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                disabled={isSubmitting}
                tabIndex={0}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 disabled:cursor-not-allowed"
              >
                {showPassword ? (
                  <FiEyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <FiEye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <FieldError id="password-error" message={showPasswordError ? errors.password : ""} />
          </div>

          {/* Remember me / forgot password */}
          <div className="mb-6 flex items-center justify-between">
            <label className="flex select-none items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isSubmitting}
                className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-2 focus:ring-slate-300"
              />
              Remember me
            </label>
            <button
              type="button"
              onClick={() => alert("Password reset flow goes here.")}
              className="text-sm font-medium text-emerald-600 transition hover:text-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            >
              Forgot password?
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1220] py-3 text-sm font-semibold text-white transition hover:bg-[#141f38] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-70"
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

          {/* Demo accounts */}
          <div className="mt-7">
            <p className="mb-3 text-center text-xs font-semibold tracking-wide text-slate-400">
              AVAILABLE DEMO ACCOUNTS
            </p>
            <div className="space-y-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => handleDemoLogin(acc)}
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-left text-sm transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="font-medium text-slate-700">{acc.label}</span>
                  <span className="text-xs text-slate-400">{acc.email}</span>
                </button>
              ))}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
