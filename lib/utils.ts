import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { Timestamp, FieldValue } from "firebase/firestore"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function convertToDate(date: Timestamp | FieldValue | Date | null | undefined): Date | null {
  if (!date) return null
  if (date instanceof Timestamp) return date.toDate()
  if (date instanceof Date) return date
  return null
}

export function convertDatesToTimestamps(data: unknown): unknown {
  if (!data) return data;
  if (data instanceof Date) return Timestamp.fromDate(data);
  if (Array.isArray(data)) return data.map(convertDatesToTimestamps);
  if (typeof data === 'object' && data !== null && !Array.isArray(data)) {
    return Object.entries(data).reduce((acc, [key, value]) => {
      (acc as Record<string, unknown>)[key] = convertDatesToTimestamps(value);
      return acc;
    }, {});
  }
  return data;
}

export function formatDate(date: Date | Timestamp | null | undefined): string {
  if (!date) return ""
  const dateObj = date instanceof Timestamp ? date.toDate() : date
  return dateObj.toLocaleDateString("en-GB", {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

export function formatEventDate(date: Date | Timestamp | null | undefined): string {
  if (!date) return "Date TBC"
  const dateObj = date instanceof Timestamp ? date.toDate() : date
  return dateObj.toLocaleDateString("en-GB", {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

export function ensureTimestamp(date: Date | Timestamp | null | undefined): Timestamp | null {
  if (!date) return null
  if (date instanceof Timestamp) return date
  if (date instanceof Date) return Timestamp.fromDate(date)
  return null
}

export function formatTimestamp(timestamp: Timestamp | null | undefined): string {
  if (!timestamp) return ""
  return timestamp.toDate().toLocaleDateString("en-GB")
}

export function generatePassword(): string {
  const length = 12
  const lowercase = "abcdefghijklmnopqrstuvwxyz"
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const numbers = "0123456789"
  const symbols = "!@#$%^&*"
  const charset = lowercase + uppercase + numbers + symbols
  let password = ""
  
  // Ensure at least one character from each category
  password += lowercase[Math.floor(Math.random() * lowercase.length)]
  password += uppercase[Math.floor(Math.random() * uppercase.length)]
  password += numbers[Math.floor(Math.random() * numbers.length)]
  password += symbols[Math.floor(Math.random() * symbols.length)]
  
  // Fill the rest with random characters
  for (let i = password.length; i < length; i++) {
    password += charset[Math.floor(Math.random() * charset.length)]
  }
  
  // Shuffle the password
  return password.split('').sort(() => Math.random() - 0.5).join('')
}

