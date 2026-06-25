// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Fungsi ini memungkinkan kita menggabungkan class Tailwind secara dinamis.
 * Sangat berguna nanti saat kita membuat animasi atau komponen yang stateful.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}