// lib/cookies/cookies.js
// next/headers import NAHI hai
//  this work on the only frontend components
export function getClientCookie(name) {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? match[2] : null;
}

export function setClientCookie(name, value, maxAgeSeconds = 60 * 60 * 8) {
  document.cookie = `${name}=${value}; path=/; max-age=${maxAgeSeconds}`;
}

export function deleteClientCookie(name) {
  document.cookie = `${name}=; path=/; max-age=0`;
}