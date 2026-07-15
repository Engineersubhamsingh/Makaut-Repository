// // src/utils/auth.js
// // Simple demo auth (frontend-only). Later replace with real backend auth.

// export function loginMock({ email, role = "student" }) {
//     // role can be "student" or "admin"
//     const payload = { email, role, ts: Date.now() };
//     const token = btoa(JSON.stringify(payload));
//     localStorage.setItem("token", token);
//     return token;
//   }
  
//   export function logout() {
//     localStorage.removeItem("token");
//   }
  
//   export function getUser() {
//     try {
//       const t = localStorage.getItem("token");
//       if (!t) return null;
//       return JSON.parse(atob(t));
//     } catch (e) {
//       return null;
//     }
//   }
  
//   export function isAuthenticated() {
//     return !!getUser();
//   }
  
//   export function isAdmin() {
//     const u = getUser();
//     return !!u && u.role === "admin";
//   }
  // Read real backend token
// export function getToken() {
//   return localStorage.getItem("token");
// }

// // User object stored in localStorage
// export function getUser() {
//   const user = localStorage.getItem("user");
//   if (!user) return null;
//   try {
//     return JSON.parse(user);
//   } catch {
//     return null;
//   }
// }

// // Check if logged in
// export function isAuthenticated() {
//   return Boolean(getToken());
// }

// // Check if user is admin
// export function isAdmin() {
//   const user = getUser();
//   return user?.role === "admin";
// }

// // Logout
// export function logout() {
//   localStorage.removeItem("token");
//   localStorage.removeItem("user");
// }


// export function isAuthenticated() {
//   return !!getToken();
// }


// src/utils/auth.js

export function getToken() {
  return localStorage.getItem("token");
}

export function getUser() {
  const user = localStorage.getItem("user");
  if (!user) return null;
  try {
    return JSON.parse(user);
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function isAdmin() {
  const user = getUser();
  return user?.role === "admin";
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}
