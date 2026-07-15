import crypto from "crypto";
import jwt from "jsonwebtoken";

const ACCESS_TTL = "15m";
const REFRESH_DAYS = 7;

export const ADMIN_ACCESS_COOKIE = "mk_admin_access";
export const ADMIN_REFRESH_COOKIE = "mk_admin_refresh";

export function createAccessToken(user) {
  return jwt.sign(
    { id: user._id.toString(), role: user.role, type: "admin_access" },
    process.env.JWT_SECRET,
    { expiresIn: ACCESS_TTL }
  );
}

export function createRefreshToken() {
  return crypto.randomBytes(48).toString("base64url");
}

export function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function refreshExpiryDate() {
  const date = new Date();
  date.setDate(date.getDate() + REFRESH_DAYS);
  return date;
}

export function getCookieOptions({ refresh = false } = {}) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: refresh ? REFRESH_DAYS * 24 * 60 * 60 * 1000 : 15 * 60 * 1000,
  };
}

export function clearCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  };
}
