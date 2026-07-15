// API Helper Service for MAKAUT Question Paper Repo

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getHeaders = () => {
  const token = localStorage.getItem("token");
  
  const headers = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
};

export const api = {
  // Authentication
  login: async (email, password) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.msg || "Login failed");
    return data;
  },

  signup: async (name, email, password) => {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.msg || "Signup failed");
    return data;
  },

  // Departments & Subjects
  getDepartments: async () => {
    const res = await fetch(`${BASE_URL}/departments`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.msg || "Failed to fetch departments");
    return data;
  },

  getSubjects: async (departmentCode = "", semester = "") => {
    const url = new URL(`${BASE_URL}/subjects`);
    if (departmentCode) url.searchParams.append("departmentCode", departmentCode);
    if (semester) url.searchParams.append("semester", semester);
    
    const res = await fetch(url.toString());
    const data = await res.json();
    if (!res.ok) throw new Error(data.msg || "Failed to fetch subjects");
    return data;
  },

  // Papers Queries
  getPapers: async (filters = {}) => {
    const url = new URL(`${BASE_URL}/papers`);
    Object.keys(filters).forEach((key) => {
      if (filters[key]) {
        url.searchParams.append(key, filters[key]);
      }
    });

    const res = await fetch(url.toString());
    const data = await res.json();
    if (!res.ok) throw new Error(data.msg || "Failed to fetch papers");
    return data;
  },

  getPaperById: async (id) => {
    const res = await fetch(`${BASE_URL}/papers/${id}`, {
      headers: getHeaders(),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.msg || "Failed to fetch paper");
    return data;
  },

  // Admin Paper Operations
  uploadPaper: async (formData, onProgress) => {
    // Custom XMLHttpRequest to monitor file upload progress
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", `${BASE_URL}/papers/upload`);

      // Set Authorization header
      const headers = getHeaders(true);
      Object.keys(headers).forEach((key) => {
        xhr.setRequestHeader(key, headers[key]);
      });

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && onProgress) {
          const percentComplete = Math.round((event.loaded / event.total) * 100);
          onProgress(percentComplete);
        }
      };

      xhr.onload = () => {
        const responseData = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(responseData);
        } else {
          reject(new Error(responseData.msg || "Failed to upload paper"));
        }
      };

      xhr.onerror = () => {
        reject(new Error("Network error during file upload"));
      };

      xhr.send(formData);
    });
  },

  updatePaper: async (id, formData) => {
    const res = await fetch(`${BASE_URL}/papers/${id}`, {
      method: "PUT",
      headers: getHeaders(true),
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.msg || "Failed to update paper");
    return data;
  },

  deletePaper: async (id) => {
    const res = await fetch(`${BASE_URL}/papers/${id}`, {
      method: "DELETE",
      headers: getHeaders(true),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.msg || "Failed to delete paper");
    return data;
  },
};
