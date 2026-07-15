// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [err, setErr] = useState("");
//   const [loading, setLoading] = useState(false);

//   function handleChange(e) {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setErr("");

//     if (!form.name || !form.email || form.password.length < 6) {
//       setErr("Please fill all fields and ensure password has at least 6 characters.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch("/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       if (!res.ok) {
//         const data = await res.json();
//         throw new Error(data.message || "Signup failed");
//       }

//       // Signup successful → redirect to login or home:
//       navigate("/login");
//     } catch (error) {
//       setErr(error.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="max-w-md mx-auto px-6 py-12">
//       <h1 className="text-2xl font-semibold">Create an account</h1>
//       <form onSubmit={handleSubmit} className="mt-6 bg-white p-6 rounded-lg shadow-sm">
//         {err && <div className="mb-4 text-sm text-red-600">{err}</div>}

//         <label className="block">
//           <span className="text-sm text-slate-700">Full name</span>
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-200 p-2"
//             required
//           />
//         </label>

//         <label className="block mt-4">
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
//           {loading ? "Creating..." : "Sign Up"}
//         </button>
//       </form>
//     </main>
//   );
// }



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [err, setErr] = useState("");
//   const [loading, setLoading] = useState(false);

//   function handleChange(e) {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setErr("");

//     if (!form.name || !form.email || form.password.length < 6) {
//       setErr("Fill all fields & password must be at least 6 characters.");
//       return;
//     }

//     setLoading(true);

//     try {
//       const res = await fetch("http://localhost:5000/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.msg || "Signup failed");
//       }

//       navigate("/login");
//     } catch (error) {
//       setErr(error.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="max-w-md mx-auto px-6 py-12">
//       <h1 className="text-2xl font-semibold">Create an account</h1>

//       <form
//         onSubmit={handleSubmit}
//         className="mt-6 bg-white p-6 rounded-lg shadow-sm"
//       >
//         {err && <div className="mb-4 text-sm text-red-600">{err}</div>}

//         <label className="block">
//           <span className="text-sm text-slate-700">Full name</span>
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-200 p-2"
//           />
//         </label>

//         <label className="block mt-4">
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
//             minLength={6}
//           />
//         </label>

//         <button
//           type="submit"
//           disabled={loading}
//           className="mt-6 w-full px-4 py-2 rounded-md bg-indigo-600 text-white"
//         >
//           {loading ? "Creating..." : "Sign Up"}
//         </button>
//       </form>
//     </main>
//   );
// }



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [err, setErr] = useState("");
//   const [loading, setLoading] = useState(false);

//   function handleChange(e) {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setErr("");

//     if (!form.name || !form.email || form.password.length < 6) {
//       setErr("Fill all fields & password must be at least 6 characters.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:5000/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.msg || "Signup failed");
//       }

//       navigate("/login");

//     } catch (error) {
//       setErr(error.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="max-w-md mx-auto px-6 py-12">
//       <h1 className="text-2xl font-semibold">Create an account</h1>

//       <form onSubmit={handleSubmit} className="mt-6 bg-white p-6 rounded-lg shadow-sm">
//         {err && <div className="mb-4 text-sm text-red-600">{err}</div>}

//         <label className="block">
//           <span className="text-sm text-slate-700">Full name</span>
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-200 p-2"
//           />
//         </label>

//         <label className="block mt-4">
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
//             minLength={6}
//           />
//         </label>

//         <button
//           type="submit"
//           disabled={loading}
//           className="mt-6 w-full px-4 py-2 rounded-md bg-indigo-600 text-white"
//         >
//           {loading ? "Creating..." : "Sign Up"}
//         </button>
//       </form>
//     </main>
//   );
// }



// src/pages/Signup.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [err, setErr] = useState("");
//   const [loading, setLoading] = useState(false);

//   function handleChange(e) {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setErr("");

//     if (!form.name || !form.email || form.password.length < 6) {
//       setErr("Please fill all fields. Password must be at least 6 characters.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:5000/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.msg || "Signup failed");
//       }

//       // After successful signup → redirect to login
//       navigate("/login");

//     } catch (error) {
//       setErr(error.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="max-w-md mx-auto px-6 py-12">
//       <h1 className="text-2xl font-semibold text-slate-900">Create your account</h1>

//       <form
//         onSubmit={handleSubmit}
//         className="mt-6 bg-white p-6 rounded-lg shadow-lg border border-slate-100"
//       >
//         {err && <div className="mb-4 text-sm text-red-600">{err}</div>}

//         {/* Name */}
//         <label className="block">
//           <span className="text-sm text-slate-700">Full Name</span>
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             className="mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm"
//             required
//           />
//         </label>

//         {/* Email */}
//         <label className="block mt-4">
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
//             minLength={6}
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
//           {loading ? "Creating account..." : "Sign Up"}
//         </button>
//       </form>
//     </main>
//   );
// }


// src/pages/Signup.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [err, setErr] = useState("");
//   const [loading, setLoading] = useState(false);

//   function handleChange(e) {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setErr("");

//     if (!form.name || !form.email || form.password.length < 6) {
//       setErr("Please fill all fields. Password must be 6+ chars.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:5000/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.msg || "Signup failed");

//       navigate("/login");

//     } catch (error) {
//       setErr(error.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="max-w-md mx-auto px-6 py-12">
//       <h1 className="text-2xl font-semibold">Create Account</h1>

//       <form
//         onSubmit={handleSubmit}
//         className="mt-6 bg-white p-6 rounded-lg shadow-lg"
//       >
//         {err && <p className="text-red-600 text-sm mb-2">{err}</p>}

//         <label>Full Name</label>
//         <input
//           name="name"
//           value={form.name}
//           onChange={handleChange}
//           className="mt-1 w-full p-2 border rounded"
//         />

//         <label className="mt-4 block">Email</label>
//         <input
//           name="email"
//           type="email"
//           value={form.email}
//           onChange={handleChange}
//           className="mt-1 w-full p-2 border rounded"
//         />

//         <label className="mt-4 block">Password</label>
//         <input
//           name="password"
//           type="password"
//           value={form.password}
//           onChange={handleChange}
//           className="mt-1 w-full p-2 border rounded"
//           minLength={6}
//         />

//         <button
//           disabled={loading}
//           className="mt-6 w-full bg-indigo-600 text-white py-2 rounded"
//         >
//           {loading ? "Creating..." : "Sign Up"}
//         </button>
//       </form>
//     </main>
//   );
// }


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import { useTranslation } from "react-i18next";

export default function Signup() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");

    if (!form.name || !form.email || form.password.length < 6) {
      setErr("All fields required & password must be 6+ characters.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || "Signup failed");

      navigate("/login");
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
        initial={{ opacity: 0, y: 50, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mk-card w-full max-w-md p-8"
      >
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-extrabold text-slate-900 dark:text-white text-center"
        >
          {t("signupPage.title")}
        </motion.h1>

        <p className="text-center text-slate-500 dark:text-slate-400 mt-1 mb-6">
          {t("signupPage.subtitle")}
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

          {/* Name */}
          <div className="space-y-1">
            <label className="block text-slate-700 dark:text-slate-300 font-semibold text-sm">{t("signupPage.fullName")}</label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              transition={{ duration: 0.1 }}
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma"
              className="mk-field w-full p-3 text-sm"
              required
            />
          </div>

          {/* Email */}
          <div className="space-y-1 mt-4">
            <label className="block text-slate-700 dark:text-slate-300 font-semibold text-sm">{t("signupPage.email")}</label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              transition={{ duration: 0.1 }}
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className="mk-field w-full p-3 text-sm"
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-1 mt-4">
            <label className="block text-slate-700 dark:text-slate-300 font-semibold text-sm">{t("signupPage.password")}</label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              transition={{ duration: 0.1 }}
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="•••••••• (6+ characters)"
              className="mk-field w-full p-3 text-sm"
              minLength={6}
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
            {loading ? t("common.loading") : t("navbar.signup")}
          </motion.button>

          {/* Footer */}
          <p className="mt-5 text-center text-slate-500 dark:text-slate-400 text-xs font-semibold">
            {t("signupPage.alreadyAccount")}{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-indigo-600 dark:text-indigo-400 underline cursor-pointer font-bold"
            >
              {t("signupPage.loginNow")}
            </span>
          </p>
        </form>
      </motion.div>
    </main>
  );
}
