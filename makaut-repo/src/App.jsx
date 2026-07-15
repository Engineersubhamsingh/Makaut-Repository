// import React from "react";
// import { Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import HomePage from "./pages/HomePage";
// import Browse from "./pages/Browse";
// // replaced old Departments import with new pages:
// import DepartmentsPage from "./pages/DepartmentsPage";
// import DepartmentDetailPage from "./pages/DepartmentDetailPage";
// import SemesterSubjectsPage from "./pages/SemesterSubjectsPage";
// import SubjectPapersPage from "./pages/SubjectPapersPage";

// import About from "./pages/About";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import PaperView from "./pages/PaperView"; // single paper view (protected)
// import NotFound from "./pages/NotFound";

// export default function App() {
//   return (
//     <div className="min-h-screen bg-white text-slate-800 flex flex-col">
//       {/* Navbar (always visible) */}
//       <Navbar />

//       {/* Main content grows to fill screen so Footer stays at bottom */}
//       <main className="flex-grow">
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/browse" element={<Browse />} />

//           {/* Departments flow (new pages) */}
//           <Route path="/departments" element={<DepartmentsPage />} />
//           <Route path="/departments/:deptCode" element={<DepartmentDetailPage />} />
//           <Route
//             path="/departments/:deptCode/semester/:sem"
//             element={<SemesterSubjectsPage />}
//           />
//           <Route
//             path="/departments/:deptCode/semester/:sem/subject/:subjectCode"
//             element={<SubjectPapersPage />}
//           />

//           <Route path="/about" element={<About />} />

//           {/* Auth pages */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />

//           {/* Paper view (protected UI: the page itself checks auth and redirects if needed) */}
//           <Route path="/paper/:id" element={<PaperView />} />

//           {/* fallback */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </main>

//       {/* Footer (always visible) */}
//       <Footer />
//     </div>
//   );
// }



import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/Homepage"; // Fix case sensitivity
import Browse from "./pages/Browse";
import DepartmentsPage from "./pages/DepartmentsPage";
import DepartmentDetailPage from "./pages/DepartmentDetailPage";
import SemesterSubjectsPage from "./pages/SemesterSubjectsPage";
import SubjectPapersPage from "./pages/SubjectPapersPage";

import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PaperView from "./pages/PaperView";
import LibraryPage from "./pages/LibraryPage"; // Add LibraryPage
import NotFound from "./pages/NotFound";

// Admin Portal Pages
import AdminUpload from "./pages/admin/AdminUpload";

// Client-side Admin Route Guard
function ProtectedAdminRoute({ children }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  
  if (!token || user.role !== "admin") {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <Routes>
      {/* 1. ADMIN PORTAL ROUTING (No Global Navbar/Footer) */}
      <Route
        path="/admin"
        element={
          <ProtectedAdminRoute>
            <AdminUpload />
          </ProtectedAdminRoute>
        }
      />

      {/* 2. STUDENT PORTAL ROUTING (Includes Global Navbar/Footer) */}
      <Route
        path="/*"
        element={
          <div className="mk-page-shell text-slate-800 dark:text-slate-100 flex flex-col">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/browse" element={<Browse />} />
                <Route path="/departments" element={<DepartmentsPage />} />
                <Route path="/departments/:deptCode" element={<DepartmentDetailPage />} />
                <Route
                  path="/departments/:deptCode/semester/:sem"
                  element={<SemesterSubjectsPage />}
                />
                <Route
                  path="/departments/:deptCode/semester/:sem/subject/:subjectCode"
                  element={<SubjectPapersPage />}
                />
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/paper/:id" element={<PaperView />} />
                <Route path="/library" element={<LibraryPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        }
      />
    </Routes>
  );
}

