export const ENSH_EMAIL_REGEX = /^[a-z0-9]+(?:[._'-][a-z0-9]+)*\.[a-z0-9]+(?:[._'-][a-z0-9]+)*@ensh\.dz$/
export const MATRICULE_REGEX = /^\d{8}$/

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase()
}

export function isEnshEmail(value: string): boolean {
  return ENSH_EMAIL_REGEX.test(normalizeEmail(value))
}

export function isValidMatricule(value: string): boolean {
  return MATRICULE_REGEX.test(value)
}
