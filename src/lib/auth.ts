import type { User } from "@/types/user";

let currentUser: User | null = null;

export function login(user: User) {
  currentUser = user;
}

export function logout() {
  currentUser = null;
}

export function getUser() {
  return currentUser;
}