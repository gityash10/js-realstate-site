import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format price in Indian numbering system (Crore and Lakh)
 * 10,000,000 (1 Crore) = 1 Cr
 * 100,000 (1 Lakh) = 1 L
 */
export function formatPriceInIndian(price: number): string {
  const crore = 10000000
  const lakh = 100000

  if (price >= crore) {
    return (price / crore).toFixed(2) + ' Cr'
  } else if (price >= lakh) {
    return (price / lakh).toFixed(2) + ' L'
  } else {
    return price.toLocaleString('en-IN')
  }
}
