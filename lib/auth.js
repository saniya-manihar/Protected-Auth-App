import jwt from 'jsonwebtoken';
import { getUserByUsername } from './users';

const { JWT_SECRET, JWT_EXPIRES_IN } = process.env;

export function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

/** for API routes: parse cookie header, verify, return user object or null */
export function getUserFromReq(req) {
  const cookie = req.headers.get('cookie') || '';
  const match = cookie.match(/token=([^;]+)/);
  if (!match) return null;
  const data = verifyToken(match[1]);
  if (!data) return null;
  return getUserByUsername(data.username) || null;
}
