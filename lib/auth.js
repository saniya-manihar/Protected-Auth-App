import jwt from 'jsonwebtoken';
import { getUserByUsername } from './users';

const { JWT_SECRET, JWT_EXPIRES_IN } = process.env;

export function signToken(payload) {
  console.log("token created",jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN }));
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token) {
  console.log("🔐 Verifying token:", token);
  console.log("🧪 JWT_SECRET being used:", JWT_SECRET);

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log("✅ Token verified successfully:", decoded);
    return decoded;
  } catch (err) {
    console.error("❌ Token verification error:", err.name, err.message);
    return null;
  }
}


/** for API routes: parse cookie header, verify, return user object or null */
export function getUserFromReq(req) {
  const cookie = req.headers.get('cookie') || '';
  console.log("cookie read ",cookie);
  const match = cookie.match(/token=([^;]+)/);
  console.log("cookie matching ",match);
  if (!match) return null;
  const data = verifyToken(match[1]);
  console.log("data while fetching users ",data);
  if (!data) return null;
  return getUserByUsername(data.username) || null;
}
