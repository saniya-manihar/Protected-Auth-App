import bcrypt from 'bcryptjs';

/**
 * user = { id, username, passwordHash, role }
 */
export const users = [];

/** create and store a new user */
export async function createUser({ username, password, role = 'user' }) {
  const existing = users.find(u => u.username === username);
  if (existing) throw new Error('User already exists');
  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: Date.now(), username, passwordHash, role };
  users.push(user);
  return { id: user.id, username, role };
}

/** lookup user by username */
export function getUserByUsername(username) {
  return users.find(u => u.username === username);
}
