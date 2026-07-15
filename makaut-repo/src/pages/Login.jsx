// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [err, setErr] = useState("");
//   const [loading, setLoading] = useState(false);

//   function handleChange(e) {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setErr("");

//     if (!form.email || !form.password) {
//       setErr("Please enter both email and password.");
//       return;
//     }

//     setLoading(true);
//     try {
//       // Replace this with your real API call
//       const res = await fetch("/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       if (!res.ok) {
//         const data = await res.json();
//         throw new Error(data.message || "Login failed");
//       }

//       const data = await res.json();
//       // Example: data = { token, user }
//       // Save token to localStorage or cookie:
//       // localStorage.setItem("token", data.token);
//       // Then redirect:
//       navigate("/");
//     } catch (error) {
//       setErr(error.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="max-w-md mx-auto px-6 py-12">
//       <h1 className="text-2xl font-semibold">Login</h1>
//       <form onSubmit={handleSubmit} className="mt-6 bg-white p-6 rounded-lg shadow-sm">
//         {err && <div className="mb-4 text-sm text-red-600">{err}</div>}

//         <label className="block">
//           <span className="text-sm text-slate-700">Email</span>
//           <input
//             name="email"
//             type="email"
//             value={form.email}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-200 p-2"
//             required
//           />
//         </label>

//         <label className="block mt-4">
//           <span className="text-sm text-slate-700">Password</span>
//           <input
//             name="password"
//             type="password"
//             value={form.password}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-200 p-2"
//             required
//             minLength={6}
//           />
//         </label>

//         <button
//           type="submit"
//           disabled={loading}
//           className="mt-6 w-full px-4 py-2 rounded-md bg-indigo-600 text-white"
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </main>
//   );
// }


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [err, setErr] = useState("");
//   const [loading, setLoading] = useState(false);

//   function handleChange(e) {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setErr("");

//     if (!form.email || !form.password) {
//       setErr("Please enter both email and password.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.msg || "Login failed");
//       }

//       // Save ALL INFO
//       localStorage.setItem("token", data.token);
//       localStorage.setItem(
//         "user",
//         JSON.stringify({
//           name: data.name,
//           email: data.email,
//           role: data.role,
//         })
//       );

//       navigate("/");
//       window.location.reload();

//     } catch (error) {
//       setErr(error.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="max-w-md mx-auto px-6 py-12">
//       <h1 className="text-2xl font-semibold">Login</h1>
//       <form onSubmit={handleSubmit} className="mt-6 bg-white p-6 rounded-lg shadow-sm">
//         {err && <div className="mb-4 text-sm text-red-600">{err}</div>}

//         <label className="block">
//           <span className="text-sm text-slate-700">Email</span>
//           <input
//             name="email"
//             type="email"
//             value={form.email}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-200 p-2"
//           />
//         </label>

//         <label className="block mt-4">
//           <span className="text-sm text-slate-700">Password</span>
//           <input
//             name="password"
//             type="password"
//             value={form.password}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-200 p-2"
//           />
//         </label>

//         <button
//           type="submit"
//           disabled={loading}
//           className="mt-6 w-full px-4 py-2 rounded-md bg-indigo-600 text-white"
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </main>
//   );
// }




// src/pages/Login.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({ email: "", password: "" });
//   const [err, setErr] = useState("");
//   const [loading, setLoading] = useState(false);

//   function handleChange(e) {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setErr("");

//     if (!form.email || !form.password) {
//       setErr("Please enter both email and password.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.msg || "Invalid email or password.");
//       }

//       // SAVE TOKEN + USER INFO
//       localStorage.setItem("token", data.token);
//       localStorage.setItem(
//         "user",
//         JSON.stringify({
//           name: data.name,
//           email: data.email,
//           role: data.role || "student",
//         })
//       );

//       // GET redirect param (optional)
//       const params = new URLSearchParams(window.location.search);
//       const redirectTo = params.get("redirect") || "/";

//       navigate(redirectTo);
//       window.location.reload(); // refresh navbar avatar

//     } catch (error) {
//       setErr(error.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="max-w-md mx-auto px-6 py-12">
//       <h1 className="text-2xl font-semibold text-slate-900">Login</h1>

//       <form
//         onSubmit={handleSubmit}
//         className="mt-6 bg-white p-6 rounded-lg shadow-lg border border-slate-100"
//       >
//         {err && <div className="mb-4 text-sm text-red-600">{err}</div>}

//         {/* Email */}
//         <label className="block">
//           <span className="text-sm text-slate-700">Email</span>
//           <input
//             name="email"
//             type="email"
//             value={form.email}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm"
//             required
//           />
//         </label>

//         {/* Password */}
//         <label className="block mt-4">
//           <span className="text-sm text-slate-700">Password</span>
//           <input
//             name="password"
//             type="password"
//             value={form.password}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm"
//             required
//           />
//         </label>

//         {/* Submit */}
//         <button
//           type="submit"
//           disabled={loading}
//           className={`mt-6 w-full px-4 py-2 rounded-md text-white 
//             ${loading ? "bg-indigo-400" : "bg-indigo-600 hover:bg-indigo-700"}
//           `}
//         >
//           {loading ? "Logging In..." : "Login"}
//         </button>
//       </form>
//     </main>
//   );
// }


// src/pages/Login.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({ email: "", password: "" });
//   const [err, setErr] = useState("");
//   const [loading, setLoading] = useState(false);

//   function handleChange(e) {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setErr("");

//     if (!form.email || !form.password) {
//       setErr("Please enter both email and password.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();

//       if (!res.ok) throw new Error(data.msg || "Invalid credentials.");

//       // STORE EVERYTHING
//       localStorage.setItem("token", data.token);
//       localStorage.setItem(
//         "user",
//         JSON.stringify({
//           name: data.name,
//           email: data.email,
//           role: data.role,
//           id: data.userId,
//         })
//       );

//       // Redirect if needed
//       const params = new URLSearchParams(window.location.search);
//       const redirectTo = params.get("redirect") || "/";

//       navigate(redirectTo);
//       window.location.reload(); // Refresh navbar avatar

//     } catch (error) {
//       setErr(error.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="max-w-md mx-auto px-6 py-12">
//       <h1 className="text-2xl font-semibold text-slate-900">Login</h1>

//       <form
//         onSubmit={handleSubmit}
//         className="mt-6 bg-white p-6 rounded-lg shadow-lg border border-slate-200"
//       >
//         {err && <p className="text-red-600 text-sm mb-4">{err}</p>}

//         <label className="block text-sm font-medium">Email</label>
//         <input
//           name="email"
//           type="email"
//           value={form.email}
//           onChange={handleChange}
//           className="mt-1 w-full p-2 border rounded-md"
//           required
//         />

//         <label className="block mt-4 text-sm font-medium">Password</label>
//         <input
//           name="password"
//           type="password"
//           value={form.password}
//           onChange={handleChange}
//           className="mt-1 w-full p-2 border rounded-md"
//           required
//         />

//         <button
//           disabled={loading}
//           className={`mt-6 w-full py-2 rounded-md text-white 
//             ${loading ? "bg-indigo-400" : "bg-indigo-600 hover:bg-indigo-700"}
//           `}
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </main>
//   );
// }

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import { useTranslation } from "react-i18next";

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "", role: "student" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");

    if (!form.email || !form.password) {
      setErr("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || "Invalid credentials.");

      // Check role matches selected role
      if (data.role !== form.role) {
        throw new Error(`Invalid credentials for role: ${form.role}.`);
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: data.name,
          email: data.email,
          role: data.role,
          id: data.userId,
        })
      );

      // Redirect based on role
      if (data.role === "admin") {
        navigate("/admin");
      } else {
        const params = new URLSearchParams(window.location.search);
        const redirectTo = params.get("redirect") || "/";
        navigate(redirectTo);
      }
      window.location.reload();
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mk-page-shell min-h-screen flex items-center justify-center px-4 py-12 transition-colors duration-300">

      {/* Animated Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mk-card w-full max-w-md p-8"
      >
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-3xl font-extrabold text-slate-900 dark:text-white text-center"
        >
          {t("loginPage.title")}
        </motion.h1>

        <p className="text-center text-slate-500 dark:text-slate-400 mt-1 mb-6">
          {t("loginPage.subtitle")}
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {err && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-600 dark:text-red-200 bg-red-500/10 border border-red-500/30 p-2 rounded-xl text-center mb-4 text-sm"
            >
              {err}
            </motion.p>
          )}

          {/* Role Selection */}
          <div className="mb-5">
            <label className="block text-slate-700 dark:text-slate-300 font-semibold text-sm mb-2">{t("navbar.profile")}</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setForm(prev => ({ ...prev, role: "student" }))}
                className={`py-2 px-4 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                  form.role === "student"
                    ? "mk-primary-button border-transparent"
                    : "mk-secondary-button"
                }`}
              >
                {t("common.studentPortal")}
              </button>
              <button
                type="button"
                onClick={() => setForm(prev => ({ ...prev, role: "admin" }))}
                className={`py-2 px-4 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                  form.role === "admin"
                    ? "mk-primary-button border-transparent"
                    : "mk-secondary-button"
                }`}
              >
                {t("common.adminPortal")}
              </button>
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1">
            <label className="block text-slate-700 dark:text-slate-300 font-semibold text-sm">{t("loginPage.email")}</label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              transition={{ duration: 0.1 }}
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="mk-field w-full p-3 text-sm"
              placeholder="name@example.com"
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-1 mt-4">
            <label className="block text-slate-700 dark:text-slate-300 font-semibold text-sm">{t("loginPage.password")}</label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              transition={{ duration: 0.1 }}
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="mk-field w-full p-3 text-sm"
              placeholder="••••••••"
              required
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            disabled={loading}
            className={`mt-6 w-full py-3 rounded-xl text-sm font-bold text-white shadow-lg cursor-pointer transition-all ${
              loading ? "bg-indigo-400" : "mk-primary-button"
            }`}
          >
            {loading ? t("common.loading") : t("common.login")}
          </motion.button>

          {/* Footer */}
          <p className="mt-5 text-center text-slate-500 dark:text-slate-400 text-xs font-semibold">
            {t("loginPage.noAccount")}{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-indigo-600 dark:text-indigo-400 underline cursor-pointer font-bold"
            >
              {t("loginPage.signupNow")}
            </span>
          </p>
        </form>
      </motion.div>
    </main>
  );
}
