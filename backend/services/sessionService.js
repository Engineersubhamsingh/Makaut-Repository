import AdminSession from "../models/AdminSession.js";
import {
  createAccessToken,
  createRefreshToken,
  hashToken,
  refreshExpiryDate,
} from "./tokenService.js";

export async function createAdminSession(user, req) {
  const refreshToken = createRefreshToken();
  const session = await AdminSession.create({
    user: user._id,
    refreshTokenHash: hashToken(refreshToken),
    userAgent: req.get("user-agent") || "",
    ipAddress: req.ip || "",
    expiresAt: refreshExpiryDate(),
  });

  return {
    accessToken: createAccessToken(user),
    refreshToken,
    session,
  };
}

export async function revokeAdminSession(refreshToken) {
  if (!refreshToken) return;

  await AdminSession.findOneAndUpdate(
    { refreshTokenHash: hashToken(refreshToken), revokedAt: { $exists: false } },
    { revokedAt: new Date() }
  );
}

export async function rotateAdminSession(refreshToken, req) {
  if (!refreshToken) return null;

  const session = await AdminSession.findOne({
    refreshTokenHash: hashToken(refreshToken),
    revokedAt: { $exists: false },
    expiresAt: { $gt: new Date() },
  }).populate("user");

  if (!session || !session.user || !session.user.isActive || session.user.role !== "admin") {
    return null;
  }

  session.revokedAt = new Date();
  await session.save();

  return createAdminSession(session.user, req);
}
