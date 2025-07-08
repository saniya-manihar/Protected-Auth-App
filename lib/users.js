import bcrypt from 'bcryptjs';

/**
 * Ensure users array persists across API route reloads
 */
const globalUsers = globalThis._users || [];
globalThis._users = globalUsers;

export const users = globalUsers;

/**
 * Create and store a new user
 * @param {Object} param0
 * @returns {Object} public user object
 */
export async function createUser({ username, password, role = 'user' }) {
  console.log("Creating user:", { username, password, role });
  console.log("Existing users:", users);

  const existing = users.find(u => u.username === username);
  if (existing) throw new Error('User already exists');

  const passwordHash = await bcrypt.hash(password, 10);
  const user = {
    id: Date.now(),
    username,
    passwordHash,
    role
  };

  users.push(user);
  console.log("User created:", users);

  return { id: user.id, username, role }; // return public data only
}

/**
 * Lookup user by username
 * @param {string} username
 * @returns {Object|null}
 */
export function getUserByUsername(username) {
  console.log("Looking for user:", username);
  console.log("Available users:", users);

  const found = users.find(u => u.username === username);
  console.log("Found user:", found);
  return found || null;
}
