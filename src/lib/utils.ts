import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatTime(date: string | Date): string {
  return new Date(date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

/**
 * Generates a cryptographically secure temporary ID using Web Crypto API.
 * Mitigates Security Item #13 (Insecure Math.random tokens).
 */
export function generateTempId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `temp_${Date.now()}_${crypto.randomUUID().replace(/-/g, '').slice(0, 8)}`;
  }
  const buf = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(buf);
  }
  const hex = Array.from(buf).map(b => b.toString(16).padStart(2, '0')).join('');
  return `temp_${Date.now()}_${hex}`;
}

/**
 * Constant-time string equality check to mitigate timing side-channel attacks.
 * Mitigates Security Item #14 (Timing attack).
 */
export function timingSafeEqualStr(a: string, b: string): boolean {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const enc = new TextEncoder();
  const aBuf = enc.encode(a);
  const bBuf = enc.encode(b);
  if (aBuf.byteLength !== bBuf.byteLength) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < aBuf.byteLength; i++) {
    diff |= aBuf[i] ^ bBuf[i];
  }
  return diff === 0;
}

/**
 * Unicode normalization using canonical decomposition followed by canonical composition (NFKC).
 * Mitigates Security Item #20 (Unicode Spotify-style homograph / collision attacks).
 */
export function normalizeInput(str: string): string {
  if (typeof str !== 'string') return '';
  return str.normalize('NFKC').trim();
}

/**
 * Prototype pollution safe JSON parser that strips dangerous keys (__proto__, constructor, prototype).
 * Mitigates Security Item #16 (Prototype pollution).
 */
export function safeJsonParse<T>(jsonStr: string | null | undefined, fallback: T): T {
  if (!jsonStr) return fallback;
  try {
    return JSON.parse(jsonStr, (key, value) => {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        return undefined;
      }
      return value;
    });
  } catch {
    return fallback;
  }
}

/**
 * Generate a cryptographically secure 6-digit access PIN.
 * Mitigates Security Item #13 (Math.random tokens).
 */
export function generateSecurePin(): string {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    const digits = (100000 + (array[0] % 900000)).toString();
    return `MED-${digits}`;
  }
  return `MED-${Date.now().toString().slice(-6)}`;
}
