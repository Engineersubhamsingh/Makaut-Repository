// import React from "react";
// import { NavLink } from "react-router-dom";
// import { FiChevronDown } from "react-icons/fi";

// export default function Navbar() {
//   return (
//     <header
//       className="border-b"
//       style={{
//         background:
//           "linear-gradient(339deg, rgba(1, 1, 74, 0.68) 6%, rgba(114, 114, 194, 1) 23%, rgba(0, 212, 255, 1) 100%)"
//       }}
//     >
//       <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

//         {/* LEFT SIDE — LOGO + NAV LINKS */}
//         <div className="flex items-center gap-10">

//           {/* Logo */}
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-md bg-slate-900 flex items-center justify-center">
//               <img
//                 src="https://img.icons8.com/ios-filled/50/ffffff/exam.png"
//                 alt="Exam Logo"
//                 className="w-5 h-5"
//               />
//             </div>
//             <span className="font-semibold text-white text-lg tracking-tight">
//               MAKAUT Repository
//             </span>
//           </div>

//           {/* Nav Links */}
//           <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
//             {[
//               { to: "/", label: "Home", end: true },
//               { to: "/browse", label: "Browse Papers" },
//               { to: "/departments", label: "Departments" },
//               { to: "/about", label: "About" }
//             ].map(({ to, label, end }) => (
//               <NavLink
//                 key={to}
//                 to={to}
//                 end={end}
//                 className={({ isActive }) =>
//                   `transition-colors ${
//                     isActive
//                       ? "text-white border-b-2 border-white pb-2"
//                       : "text-slate-100 hover:text-white"
//                   }`
//                 }
//               >
//                 {label}
//               </NavLink>
//             ))}

            
//           </nav>
//         </div>

//         {/* RIGHT SIDE — LOGIN / SIGNUP */}
//         <div className="flex items-center gap-4">
//           <NavLink
//             to="/login"
//             className={({ isActive }) =>
//               `text-sm font-medium ${
//                 isActive
//                   ? "text-white"
//                   : "text-slate-100 hover:text-white"
//               }`
//             }
//           >
//             Login
//           </NavLink>

//           <NavLink
//             to="/signup"
//             className={({ isActive }) =>
//               `px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-colors ${
//                 isActive
//                   ? "bg-slate-900 text-white"
//                   : "bg-slate-800 text-white hover:bg-slate-900"
//               }`
//             }
//           >
//             Sign Up
//           </NavLink>
//         </div>

//       </div>
//     </header>
//   );
// }


// import React from "react";
// import { NavLink, Link } from "react-router-dom";
// import { FiChevronDown } from "react-icons/fi";

// export default function Navbar() {
//   // Check if logged in
//   const user = JSON.parse(localStorage.getItem("user"));

//   return (
//     <header
//       className="border-b"
//       style={{
//         background:
//           "linear-gradient(339deg, rgba(1, 1, 74, 0.68) 6%, rgba(114, 114, 194, 1) 23%, rgba(0, 212, 255, 1) 100%)"
//       }}
//     >
//       <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

//         {/* LEFT — LOGO + NAV LINKS */}
//         <div className="flex items-center gap-10">

//           {/* Logo */}
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-md bg-slate-900 flex items-center justify-center">
//               <img
//                 src="https://img.icons8.com/ios-filled/50/ffffff/exam.png"
//                 alt="Exam Logo"
//                 className="w-5 h-5"
//               />
//             </div>
//             <span className="font-semibold text-white text-lg tracking-tight">
//               MAKAUT Repository
//             </span>
//           </div>

//           {/* Navigation Links */}
//           <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
//             {[
//               { to: "/", label: "Home", end: true },
//               { to: "/browse", label: "Browse Papers" },
//               { to: "/departments", label: "Departments" },
//               { to: "/about", label: "About" }
//             ].map(({ to, label, end }) => (
//               <NavLink
//                 key={to}
//                 to={to}
//                 end={end}
//                 className={({ isActive }) =>
//                   `transition-colors ${
//                     isActive
//                       ? "text-white border-b-2 border-white pb-2"
//                       : "text-slate-100 hover:text-white"
//                   }`
//                 }
//               >
//                 {label}
//               </NavLink>
//             ))}
//           </nav>
//         </div>

//         {/* RIGHT — LOGIN / SIGNUP OR USER AVATAR */}
//         <div className="flex items-center gap-4">

//           {/* If logged in → show avatar */}
//           {user ? (
//             <div className="relative group cursor-pointer">

//               {/* Avatar Circle */}
//               <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center uppercase">
//                 {user.name?.charAt(0) ?? "U"}
//               </div>

//               {/* Dropdown */}
//               <div className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-md p-3 opacity-0 group-hover:opacity-100 transition pointer-events-auto">

//                 <p className="font-medium text-slate-700">{user.name}</p>
//                 <p className="text-xs text-slate-500">{user.email}</p>

//                 <button
//                   onClick={() => {
//                     localStorage.removeItem("token");
//                     localStorage.removeItem("user");
//                     window.location.reload();
//                   }}
//                   className="mt-3 w-full text-left text-red-600 text-sm px-2 py-1 rounded hover:bg-red-50"
//                 >
//                   Logout
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <>
//               {/* Login Button */}
//               <NavLink
//                 to="/login"
//                 className={({ isActive }) =>
//                   `text-sm font-medium ${
//                     isActive
//                       ? "text-white"
//                       : "text-slate-100 hover:text-white"
//                   }`
//                 }
//               >
//                 Login
//               </NavLink>

//               {/* Signup button */}
//               <NavLink
//                 to="/signup"
//                 className={({ isActive }) =>
//                   `px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-colors ${
//                     isActive
//                       ? "bg-slate-900 text-white"
//                       : "bg-slate-800 text-white hover:bg-slate-900"
//                   }`
//                 }
//               >
//                 Sign Up
//               </NavLink>
//             </>
//           )}

//         </div>
//       </div>
//     </header>
//   );
// }


// import React, { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { getUser, isAuthenticated, logout } from "../utils/auth";

// export default function Navbar() {
//   const navigate = useNavigate();
//   const user = getUser();
//   const [open, setOpen] = useState(false);

//   function handleLogout() {
//     logout();
//     setOpen(false);
//     navigate("/");
//     window.location.reload();
//   }

//   return (
//     <header
//       className="border-b"
//       style={{
//         background:
//           "linear-gradient(339deg, rgba(1, 1, 74, 0.68) 6%, rgba(114, 114, 194, 1) 23%, rgba(0, 212, 255, 1) 100%)",
//       }}
//     >
//       <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

//         {/* LEFT SIDE */}
//         <div className="flex items-center gap-10">
//           {/* Logo */}
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-md bg-slate-900 flex items-center justify-center">
//               <img
//                 src="https://img.icons8.com/ios-filled/50/ffffff/exam.png"
//                 alt="Logo"
//                 className="w-5 h-5"
//               />
//             </div>
//             <span className="font-semibold text-white text-lg tracking-tight">
//               MAKAUT Repository
//             </span>
//           </div>

//           {/* NAV LINKS */}
//           <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
//             {[
//               { to: "/", label: "Home", end: true },
//               { to: "/browse", label: "Browse Papers" },
//               { to: "/departments", label: "Departments" },
//               { to: "/about", label: "About" },
//             ].map(({ to, label, end }) => (
//               <NavLink
//                 key={to}
//                 to={to}
//                 end={end}
//                 className={({ isActive }) =>
//                   `transition-colors ${
//                     isActive
//                       ? "text-white border-b-2 border-white pb-2"
//                       : "text-slate-100 hover:text-white"
//                   }`
//                 }
//               >
//                 {label}
//               </NavLink>
//             ))}
//           </nav>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="relative">
//           {!isAuthenticated() ? (
//             // Not logged in → Show Login + Signup
//             <div className="flex items-center gap-4">
//               <NavLink
//                 to="/login"
//                 className="text-sm font-medium text-slate-100 hover:text-white"
//               >
//                 Login
//               </NavLink>

//               <NavLink
//                 to="/signup"
//                 className="px-4 py-2 rounded-md bg-slate-900 text-white text-sm font-medium"
//               >
//                 Sign Up
//               </NavLink>
//             </div>
//           ) : (
//             // Logged in → Show Avatar Dropdown
//             <div className="relative">
//               <button
//                 onClick={() => setOpen(!open)}
//                 className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-semibold text-indigo-700 border shadow"
//               >
//                 {user?.name?.charAt(0).toUpperCase()}
//               </button>

//               {open && (
//                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-40 animate-fade">
//                   <div className="p-3 border-b">
//                     <p className="font-medium text-slate-800">{user?.name}</p>
//                     <p className="text-xs text-slate-500">{user?.email}</p>

//                     {user?.role === "admin" && (
//                       <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full inline-block mt-2">
//                         Admin
//                       </span>
//                     )}
//                   </div>

//                   <button
//                     onClick={() => {
//                       navigate("/profile");
//                       setOpen(false);
//                     }}
//                     className="w-full text-left px-4 py-2 text-sm hover:bg-slate-100"
//                   >
//                     My Profile
//                   </button>

//                   <button
//                     onClick={() => {
//                       navigate("/saved");
//                       setOpen(false);
//                     }}
//                     className="w-full text-left px-4 py-2 text-sm hover:bg-slate-100"
//                   >
//                     Saved Papers
//                   </button>

//                   <button
//                     onClick={handleLogout}
//                     className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
//                   >
//                     Logout
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }


// import React, { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { FiMenu, FiX } from "react-icons/fi";
// import { logout } from "../utils/auth";

// export default function Navbar() {
//   const navigate = useNavigate();
//   const [open, setOpen] = useState(false);
//   const user = JSON.parse(localStorage.getItem("user"));

//   // Generate initials → "Subham Singh" → "SS"
//   function getInitials(name) {
//     if (!name) return "?";
//     const parts = name.trim().split(" ");
//     if (parts.length === 1) return parts[0][0].toUpperCase();
//     return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
//   }

//   const initials = user?.name ? getInitials(user.name) : "";

//   function handleLogout() {
//     logout();
//     navigate("/");
//     window.location.reload();
//   }

//   return (
//     <header
//       className="border-b sticky top-0 z-50 backdrop-blur-xl bg-[#020617]/70"
//     >
//       <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

//         {/* LEFT SIDE — LOGO */}
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 bg-indigo-700 rounded-lg flex items-center justify-center text-white font-bold">
//             <img
//               src="https://img.icons8.com/ios-filled/50/ffffff/exam.png"
//               className="w-5 h-5"
//             />
//           </div>
//           <span className="text-white text-lg font-semibold tracking-tight">
//             MAKAUT Repository
//           </span>
//         </div>

//         {/* DESKTOP NAV LINKS */}
//         <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
//           {[
//             { to: "/", label: "Home" },
//             { to: "/browse", label: "Browse Papers" },
//             { to: "/departments", label: "Departments" },
//             { to: "/about", label: "About" },
//           ].map(({ to, label }) => (
//             <NavLink
//               key={to}
//               to={to}
//               className={({ isActive }) =>
//                 `transition-colors ${
//                   isActive
//                     ? "text-white font-semibold"
//                     : "text-slate-200 hover:text-white"
//                 }`
//               }
//             >
//               {label}
//             </NavLink>
//           ))}
//         </nav>

//         {/* RIGHT SIDE — LOGIN / SIGNUP / AVATAR */}
//         <div className="hidden md:flex items-center gap-4">

//           {!user ? (
//             <>
//               <NavLink
//                 to="/login"
//                 className="text-slate-200 hover:text-white text-sm"
//               >
//                 Login
//               </NavLink>

//               <NavLink
//                 to="/signup"
//                 className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition"
//               >
//                 Sign Up
//               </NavLink>
//             </>
//           ) : (
//             <div className="relative group">
//               {/* Avatar */}
//               <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold cursor-pointer">
//                 {initials}
//               </div>

//               {/* Dropdown menu */}
//               <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
//                 <p className="px-4 py-2 text-slate-700 text-sm border-b">
//                   {user.name}
//                 </p>

//                 <button
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-100"
//                   onClick={() => navigate("/profile")}
//                 >
//                   Profile
//                 </button>

//                 <button
//                   className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-slate-100"
//                   onClick={handleLogout}
//                 >
//                   Logout
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* MOBILE MENU BUTTON */}
//         <button
//           className="md:hidden text-white text-2xl"
//           onClick={() => setOpen(!open)}
//         >
//           {open ? <FiX /> : <FiMenu />}
//         </button>
//       </div>

//       {/* MOBILE MENU */}
//       {open && (
//         <div className="md:hidden bg-[#0f172a]/95 backdrop-blur-lg px-6 py-4 text-white space-y-4">

//           <NavLink to="/" className="block" onClick={() => setOpen(false)}>
//             Home
//           </NavLink>
//           <NavLink to="/browse" className="block" onClick={() => setOpen(false)}>
//             Browse Papers
//           </NavLink>
//           <NavLink to="/departments" className="block" onClick={() => setOpen(false)}>
//             Departments
//           </NavLink>
//           <NavLink to="/about" className="block" onClick={() => setOpen(false)}>
//             About
//           </NavLink>

//           {!user ? (
//             <>
//               <NavLink to="/login" className="block" onClick={() => setOpen(false)}>
//                 Login
//               </NavLink>
//               <NavLink to="/signup" className="block" onClick={() => setOpen(false)}>
//                 Sign Up
//               </NavLink>
//             </>
//           ) : (
//             <div className="pt-4 border-t border-slate-700">

//               <p className="text-sm text-slate-300 mb-2">Logged in as: {user.name}</p>

//               <button
//                 onClick={handleLogout}
//                 className="text-red-400 font-semibold"
//               >
//                 Logout
// import React, { useState, useRef } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { getUser, isAuthenticated, logout } from "../utils/auth";
// import { HiSun, HiMoon } from "react-icons/hi";
// import FontSizeControls from "./FontSizeControls";
// import ScreenZoomControls from "./ScreenZoomControls";
// import { useTranslation } from "react-i18next";

// export default function Navbar() {
//   const { t, i18n } = useTranslation();
//   const navigate = useNavigate();
//   const user = getUser();

//   const [menuOpen, setMenuOpen] = useState(false);
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [darkMode, setDarkMode] = useState(() =>
//     document.documentElement.classList.contains("dark")
//   );
//   const timeoutRef = useRef(null);

//   function toggleTheme() {
//     const isDark = document.documentElement.classList.contains("dark");
//     if (isDark) {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("theme", "light");
//       setDarkMode(false);
//     } else {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("theme", "dark");
//       setDarkMode(true);
//     }
//   }

//   const changeLanguage = (lng) => {
//     i18n.changeLanguage(lng);
//     localStorage.setItem("lang", lng);
//   };

//   // INITIALS FUNCTION
//   const initials = user?.name
//     ? user.name.split(" ").map((w) => w[0]).join("").toUpperCase()
//     : "";

//   function handleLogout() {
//     logout();
//     window.location.reload();
//   }

//   // Dropdown Hover Delay
//   function handleMouseEnter() {
//     clearTimeout(timeoutRef.current);
//     setDropdownOpen(true);
//   }

//   // Dropdown Hover Delay
//   function handleMouseLeave() {
//     timeoutRef.current = setTimeout(() => {
//       setDropdownOpen(false);
//     }, 250);
//   }

//   return (
//     <header className="bg-white/80 backdrop-blur-sm dark:bg-slate-950 text-slate-900 dark:text-white sticky top-0 z-50 shadow-md border-b border-slate-200/60 dark:border-slate-900 transition-colors duration-300">
//       <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

//         {/* LOGO */}
//         <div className="flex items-center gap-3">
//           <div className="w-9 h-9 bg-indigo-600 rounded-md flex items-center justify-center shadow-md">
//             <img
//               src="https://img.icons8.com/ios-filled/50/ffffff/exam.png"
//               className="w-5 h-5"
//               alt="Logo"
//             />
//           </div>

//           <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
//             {t("navbar.title")}
//           </span>
//         </div>

//         {/* NAV LINKS (desktop) */}
//         <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
//           <NavLink to="/" className={({ isActive }) => `transition-colors duration-200 cursor-pointer ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-650 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-white"}`}>{t("navbar.home")}</NavLink>
//           <NavLink to="/browse" className={({ isActive }) => `transition-colors duration-200 cursor-pointer ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-650 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-white"}`}>{t("navbar.browse")}</NavLink>
//           <NavLink to="/departments" className={({ isActive }) => `transition-colors duration-200 cursor-pointer ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-650 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-white"}`}>{t("navbar.departments")}</NavLink>
//           <NavLink to="/library" className={({ isActive }) => `transition-colors duration-200 cursor-pointer ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-650 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-white"}`}>{t("navbar.library")}</NavLink>
//           <NavLink to="/about" className={({ isActive }) => `transition-colors duration-200 cursor-pointer ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-650 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-white"}`}>{t("navbar.about")}</NavLink>
//         </nav>

//         {/* RIGHT SIDE */}
//         <div className="flex items-center gap-4">

//           {/* Language Switcher */}
//           <div className="flex items-center gap-1.5 text-xs font-bold bg-slate-105 border border-slate-200 dark:bg-slate-800 dark:border-slate-700/60 px-2.5 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 transition-all shadow-sm">
//             <button
//               onClick={() => changeLanguage("en")}
//               className={`hover:text-indigo-600 dark:hover:text-white transition cursor-pointer ${i18n.language === "en" ? "text-indigo-600 dark:text-indigo-400" : ""}`}
//             >
//               English
//             </button>
//             <span className="opacity-30">|</span>
//             <button
//               onClick={() => changeLanguage("bn")}
//               className={`hover:text-indigo-600 dark:hover:text-white transition cursor-pointer ${i18n.language === "bn" ? "text-indigo-600 dark:text-indigo-400" : ""}`}
//             >
//               বাংলা
//             </button>
//           </div>

//           {/* Theme Toggler */}
//           <button
//             onClick={toggleTheme}
//             className="p-2 rounded-lg bg-slate-105 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition border border-slate-200/50 dark:border-transparent cursor-pointer shadow-sm"
//             aria-label="Toggle Theme"
//           >
//             {darkMode ? <HiSun className="w-5 h-5 text-amber-400" /> : <HiMoon className="w-5 h-5 text-indigo-600" />}
//           </button>

//           <div className="hidden xl:flex items-center gap-2">
//             <FontSizeControls compact />
//             <ScreenZoomControls compact />
//           </div>

//           {/* IF NOT LOGGED IN */}
//           {!isAuthenticated() && (
//             <>
//               <NavLink to="/login" className="text-slate-650 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-white transition-colors duration-200 font-semibold">{t("navbar.login")}</NavLink>
//               <NavLink
//                 to="/signup"
//                 className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white rounded-lg text-sm font-semibold shadow-md shadow-indigo-500/10 hover:shadow-lg transition-all"
//               >
//                 {t("navbar.signup")}
//               </NavLink>
//             </>
//           )}

//           {/* IF LOGGED IN — AVATAR */}
//           {isAuthenticated() && (
//             <div
//               className="relative"
//               onMouseEnter={handleMouseEnter}
//               onMouseLeave={handleMouseLeave}
//             >
//               {/* AVATAR CIRCLE */}
//               <div className="
//                 w-10 h-10 rounded-full bg-indigo-600 
//                 flex items-center justify-center text-white font-bold cursor-pointer shadow-md
//               ">
//                 {initials}
//               </div>

//               {/* DROPDOWN */}
//               {dropdownOpen && (
//                 <div className="
//                   absolute right-0 mt-3 w-44 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100
//                   rounded-lg shadow-lg py-2 border border-slate-100 dark:border-slate-700 animate-fadeIn
//                 ">
//                   <p className="px-4 py-2 text-sm font-semibold border-b border-slate-100 dark:border-slate-700">{user.name}</p>

//                   <button
//                     onClick={() => navigate("/library")}
//                     className="w-full text-left px-4 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
//                   >
//                     {t("navbar.library")}
//                   </button>

//                   <button
//                     onClick={handleLogout}
//                     className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition border-t border-slate-100 dark:border-slate-700 cursor-pointer"
//                   >
//                     {t("navbar.logout")}
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* MOBILE MENU BUTTON */}
//           <button
//             className="md:hidden ml-3 text-xl cursor-pointer text-slate-700 dark:text-white"
//             onClick={() => setMenuOpen(!menuOpen)}
//             aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
//             aria-expanded={menuOpen}
//           >
//             ☰
//           </button>
//         </div>
//       </div>

//       {/* MOBILE MENU */}
//       {menuOpen && (
//         <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-lg transition-colors duration-300">
//           <FontSizeControls className="justify-between rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-3 text-slate-800 dark:text-white" />
//           <ScreenZoomControls className="justify-between rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-3 text-slate-800 dark:text-white" />

//           <NavLink to="/" className="block text-slate-700 hover:text-indigo-600 dark:text-slate-350 dark:hover:text-white font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.home")}</NavLink>
//           <NavLink to="/browse" className="block text-slate-700 hover:text-indigo-600 dark:text-slate-350 dark:hover:text-white font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.browse")}</NavLink>
//           <NavLink to="/departments" className="block text-slate-700 hover:text-indigo-600 dark:text-slate-350 dark:hover:text-white font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.departments")}</NavLink>
//           <NavLink to="/library" className="block text-slate-700 hover:text-indigo-600 dark:text-slate-350 dark:hover:text-white font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.library")}</NavLink>
//           <NavLink to="/about" className="block text-slate-700 hover:text-indigo-600 dark:text-slate-350 dark:hover:text-white font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.about")}</NavLink>

//           {!isAuthenticated() ? (
//             <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
//               <NavLink to="/login" className="block text-slate-700 hover:text-indigo-600 dark:text-slate-350 dark:hover:text-white font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.login")}</NavLink>
//               <NavLink to="/signup" className="block px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded text-center font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.signup")}</NavLink>
//             </div>
//           ) : (
//             <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
//               <button onClick={handleLogout} className="block w-full text-left text-red-500 font-semibold cursor-pointer">{t("navbar.logout")}</button>
//             </div>
//           )}
//         </div>
//       )}
//     </header>
//   );
// }


import React, { useState, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { getUser, isAuthenticated, logout } from "../utils/auth";
import { HiSun, HiMoon } from "react-icons/hi";
import FontSizeControls from "./FontSizeControls";
import ScreenZoomControls from "./ScreenZoomControls";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const user = getUser();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark")
  );
  const timeoutRef = useRef(null);

  function toggleTheme() {
    const isDark = document.documentElement.classList.contains("dark");
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  }

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("lang", lng);
  };

  // INITIALS FUNCTION
  const initials = user?.name
    ? user.name.split(" ").map((w) => w[0]).join("").toUpperCase()
    : "";

  function handleLogout() {
    logout();
    window.location.reload();
  }

  // Dropdown Hover Delay
  function handleMouseEnter() {
    clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  }

  // Dropdown Hover Delay
  function handleMouseLeave() {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 250);
  }

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600/95 via-violet-600/95 to-purple-700/95 text-white shadow-xl shadow-indigo-900/10 backdrop-blur-md transition-colors duration-300 dark:bg-slate-950/80 dark:bg-none dark:text-white dark:shadow-none">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl border border-white/20 bg-white/15 flex items-center justify-center shadow-md shadow-indigo-950/10">
            <img
              src="https://img.icons8.com/ios-filled/50/ffffff/exam.png"
              className="w-5 h-5"
              alt="Logo"
            />
          </div>

          <span className="font-bold text-lg tracking-tight text-white">
            {t("navbar.title")}
          </span>
        </div>

        {/* NAV LINKS (desktop) */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-5 text-sm font-semibold">
          <NavLink to="/" className={({ isActive }) => `rounded-lg px-2.5 py-1.5 transition-all duration-200 cursor-pointer ${isActive ? "bg-white/15 text-white shadow-sm" : "text-indigo-100/90 hover:bg-white/10 hover:text-white dark:text-slate-300 dark:hover:text-white"}`}>{t("navbar.home")}</NavLink>
          <NavLink to="/browse" className={({ isActive }) => `rounded-lg px-2.5 py-1.5 transition-all duration-200 cursor-pointer ${isActive ? "bg-white/15 text-white shadow-sm" : "text-indigo-100/90 hover:bg-white/10 hover:text-white dark:text-slate-300 dark:hover:text-white"}`}>{t("navbar.browse")}</NavLink>
          <NavLink to="/departments" className={({ isActive }) => `rounded-lg px-2.5 py-1.5 transition-all duration-200 cursor-pointer ${isActive ? "bg-white/15 text-white shadow-sm" : "text-indigo-100/90 hover:bg-white/10 hover:text-white dark:text-slate-300 dark:hover:text-white"}`}>{t("navbar.departments")}</NavLink>
          <NavLink to="/library" className={({ isActive }) => `rounded-lg px-2.5 py-1.5 transition-all duration-200 cursor-pointer ${isActive ? "bg-white/15 text-white shadow-sm" : "text-indigo-100/90 hover:bg-white/10 hover:text-white dark:text-slate-300 dark:hover:text-white"}`}>{t("navbar.library")}</NavLink>
          <NavLink to="/about" className={({ isActive }) => `rounded-lg px-2.5 py-1.5 transition-all duration-200 cursor-pointer ${isActive ? "bg-white/15 text-white shadow-sm" : "text-indigo-100/90 hover:bg-white/10 hover:text-white dark:text-slate-300 dark:hover:text-white"}`}>{t("navbar.about")}</NavLink>
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-2 lg:gap-3">

          {/* Language Switcher */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold bg-white/12 border border-white/20 dark:bg-slate-800 dark:border-slate-700/60 px-2.5 py-1.5 rounded-xl text-indigo-100 dark:text-slate-300 transition-all shadow-sm shadow-indigo-950/10">
            <button
              onClick={() => changeLanguage("en")}
              className={`hover:text-white transition cursor-pointer ${i18n.language === "en" ? "text-white dark:text-indigo-400" : ""}`}
            >
              English
            </button>
            <span className="opacity-30">|</span>
            <button
              onClick={() => changeLanguage("bn")}
              className={`hover:text-white transition cursor-pointer ${i18n.language === "bn" ? "text-white dark:text-indigo-400" : ""}`}
            >
              বাংলা
            </button>
          </div>

          {/* Theme Toggler */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-white/12 hover:bg-white/20 dark:bg-slate-800 dark:hover:bg-slate-700 transition border border-white/20 dark:border-transparent cursor-pointer shadow-sm shadow-indigo-950/10"
            aria-label="Toggle Theme"
          >
            {darkMode ? <HiSun className="w-5 h-5 text-amber-400" /> : <HiMoon className="w-5 h-5 text-white" />}
          </button>

          <div className="hidden lg:flex items-center gap-2">
            <FontSizeControls compact className="text-white" />
            <ScreenZoomControls compact className="text-white" />
          </div>

          {/* IF NOT LOGGED IN */}
          {!isAuthenticated() && (
            <>
              <NavLink to="/login" className="hidden md:inline text-indigo-100 hover:text-white dark:text-slate-300 dark:hover:text-white transition-colors duration-200 font-semibold">{t("navbar.login")}</NavLink>
              <NavLink
                to="/signup"
                className="hidden md:inline-flex px-4 py-2 bg-white text-indigo-700 hover:bg-indigo-50 rounded-xl text-sm font-semibold shadow-md shadow-indigo-950/10 hover:shadow-lg transition-all dark:bg-indigo-600 dark:text-white dark:hover:bg-indigo-500"
              >
                {t("navbar.signup")}
              </NavLink>
            </>
          )}

          {/* IF LOGGED IN — AVATAR */}
          {isAuthenticated() && (
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* AVATAR CIRCLE */}
              <div className="
                w-10 h-10 rounded-full bg-white
                flex items-center justify-center text-indigo-700 font-bold cursor-pointer shadow-md shadow-indigo-950/10 dark:bg-indigo-600 dark:text-white
              ">
                {initials}
              </div>

              {/* DROPDOWN */}
              {dropdownOpen && (
                <div className="
                  absolute right-0 mt-3 w-44 bg-white/80 dark:bg-slate-800 text-slate-900 dark:text-slate-100
                  rounded-lg shadow-lg shadow-indigo-100/50 py-2 border border-indigo-100 dark:border-slate-700 animate-fadeIn
                ">
                  <p className="px-4 py-2 text-sm font-semibold border-b border-indigo-100 dark:border-slate-700">{user.name}</p>

                  <button
                    onClick={() => navigate("/library")}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-indigo-100 hover:text-indigo-600 dark:hover:bg-slate-700 dark:hover:text-white transition cursor-pointer"
                  >
                    {t("navbar.library")}
                  </button>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-indigo-100 dark:hover:bg-slate-700 transition border-t border-indigo-100 dark:border-slate-700 cursor-pointer"
                  >
                    {t("navbar.logout")}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden ml-3 text-xl cursor-pointer text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            ☰
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 dark:bg-slate-900 dark:bg-none border-t border-white/10 dark:border-slate-800 p-4 space-y-3 shadow-lg shadow-indigo-900/20 transition-colors duration-300">
          <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-3 py-2 text-sm font-bold text-indigo-50 dark:border-slate-700 dark:bg-slate-900/60">
            <span>Language</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => changeLanguage("en")}
                className={`rounded-lg px-2 py-1 transition hover:bg-white/15 ${i18n.language === "en" ? "bg-white/15 text-white" : ""}`}
              >
                English
              </button>
              <button
                onClick={() => changeLanguage("bn")}
                className={`rounded-lg px-2 py-1 transition hover:bg-white/15 ${i18n.language === "bn" ? "bg-white/15 text-white" : ""}`}
              >
                বাংলা
              </button>
            </div>
          </div>
          <FontSizeControls className="justify-between rounded-2xl border border-white/15 dark:border-slate-700 bg-white/10 dark:bg-slate-900/60 p-3 text-white" />
          <ScreenZoomControls className="justify-between rounded-2xl border border-white/15 dark:border-slate-700 bg-white/10 dark:bg-slate-900/60 p-3 text-white" />

          <NavLink to="/" className="block text-indigo-50 hover:text-white hover:bg-white/15 rounded-xl px-3 py-2 dark:text-slate-300 dark:hover:text-white font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.home")}</NavLink>
          <NavLink to="/browse" className="block text-indigo-50 hover:text-white hover:bg-white/15 rounded-xl px-3 py-2 dark:text-slate-300 dark:hover:text-white font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.browse")}</NavLink>
          <NavLink to="/departments" className="block text-indigo-50 hover:text-white hover:bg-white/15 rounded-xl px-3 py-2 dark:text-slate-300 dark:hover:text-white font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.departments")}</NavLink>
          <NavLink to="/library" className="block text-indigo-50 hover:text-white hover:bg-white/15 rounded-xl px-3 py-2 dark:text-slate-300 dark:hover:text-white font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.library")}</NavLink>
          <NavLink to="/about" className="block text-indigo-50 hover:text-white hover:bg-white/15 rounded-xl px-3 py-2 dark:text-slate-300 dark:hover:text-white font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.about")}</NavLink>

          {!isAuthenticated() ? (
            <div className="pt-3 border-t border-white/15 dark:border-slate-800 flex flex-col gap-2">
              <NavLink to="/login" className="block text-indigo-50 hover:text-white hover:bg-white/15 rounded-xl px-3 py-2 dark:text-slate-300 dark:hover:text-white font-semibold" onClick={() => setMenuOpen(false)}>{t("navbar.login")}</NavLink>
              <NavLink to="/signup" className="block px-4 py-2 bg-white text-indigo-700 rounded-xl text-center font-semibold dark:bg-indigo-600 dark:text-white" onClick={() => setMenuOpen(false)}>{t("navbar.signup")}</NavLink>
            </div>
          ) : (
            <div className="pt-3 border-t border-white/15 dark:border-slate-800">
              <button onClick={handleLogout} className="block w-full text-left text-red-500 font-semibold cursor-pointer">{t("navbar.logout")}</button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
