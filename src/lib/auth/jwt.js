import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
const ADMIN_JWT_SECRET = process.env.ADMIN_JWT_SECRET;

export function signAuthToken(userId) {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not set. Add it to your .env file.");
  }
  return jwt.sign({ user: { id: userId } }, JWT_SECRET, { expiresIn: "7d" });
}
export function LoginAdminToken(password) {
  if (!ADMIN_JWT_SECRET) {
    throw new Error("JWT_SECRET is not set. Add it to your .env file.");
  }
  return jwt.sign({ user:password }, ADMIN_JWT_SECRET, { expiresIn: "7d" });
}

export function verifyAdminToken(token) {
  if (!ADMIN_JWT_SECRET) {
    throw new Error("JWT_SECRET is not set. Add it to your .env file.");
  }
  try {
    return jwt.verify(token, ADMIN_JWT_SECRET);
  } catch {
    return null;
  }
}
export function verifyUserToken(token) {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not set. Add it to your .env file.");
  }
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}
