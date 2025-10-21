import { User } from '../types';

const USERS_KEY = 'lavs_users';
const OTP_KEY = 'lavs_otps';

export function getUsers(): User[] {
  const data = localStorage.getItem(USERS_KEY);
  if (data) {
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  }
  return [];
}

export function setUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUser(identifier: string): User | undefined {
  const users = getUsers();
  return users.find(
    u => u.email === identifier || u.phone === identifier
  );
}

export function addUser(user: User) {
  const users = getUsers();
  users.push(user);
  setUsers(users);
}

export function setOTP(identifier: string, otp: string) {
  const otps = getOTPs();
  otps[identifier] = { otp, expires: Date.now() + 5 * 60 * 1000 };
  localStorage.setItem(OTP_KEY, JSON.stringify(otps));
}

export function getOTPs(): Record<string, { otp: string; expires: number }> {
  const data = localStorage.getItem(OTP_KEY);
  if (data) {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return {};
}

export function verifyOTP(identifier: string, otp: string): boolean {
  const otps = getOTPs();
  const entry = otps[identifier];
  if (!entry) return false;
  if (entry.otp === otp && entry.expires > Date.now()) {
    delete otps[identifier];
    localStorage.setItem(OTP_KEY, JSON.stringify(otps));
    return true;
  }
  return false;
}

export function removeOTP(identifier: string) {
  const otps = getOTPs();
  delete otps[identifier];
  localStorage.setItem(OTP_KEY, JSON.stringify(otps));
}
