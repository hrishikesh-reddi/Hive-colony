import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges standard Tailwind classes with dynamic overrides seamlessly.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
