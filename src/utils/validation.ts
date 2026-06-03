const NAME_REGEX = /^[A-Za-z0-9 -]+$/
const OWNER_REGEX = /^[A-Za-z ]+$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const INTEGER_REGEX = /^\d+$/

export const PRIORITY_VALUES = ['low', 'medium', 'high']
export const CATEGORY_VALUES = ['internal', 'external', 'vendor']

export const validators = {
  resourceName(value: string): string | undefined {
    const trimmed = value.trim()
    if (!trimmed) return 'Resource name is required'
    if (trimmed.length > 255) return 'Must be at most 255 characters'
    if (!NAME_REGEX.test(trimmed))
      return 'Only letters, numbers, spaces, and hyphens are allowed'
    return undefined
  },
  owner(value: string): string | undefined {
    const trimmed = value.trim()
    if (!trimmed) return 'Owner is required'
    if (trimmed.length > 255) return 'Must be at most 255 characters'
    if (!OWNER_REGEX.test(trimmed)) return 'Only letters and spaces are allowed'
    return undefined
  },
  email(value: string): string | undefined {
    const trimmed = value.trim()
    if (!trimmed) return 'Email is required'
    if (!EMAIL_REGEX.test(trimmed)) return 'Must be a valid email'
    return undefined
  },
  description(value: string): string | undefined {
    const trimmed = value.trim()
    if (!trimmed) return 'Description is required'
    if (trimmed.length > 1000) return 'Must be at most 1000 characters'
    return undefined
  },
  priority(value: string): string | undefined {
    if (!PRIORITY_VALUES.includes(value)) return 'Pick a priority'
    return undefined
  },
  projectName(value: string): string | undefined {
    const trimmed = value.trim()
    if (!trimmed) return 'Project name is required'
    if (trimmed.length > 255) return 'Must be at most 255 characters'
    if (!NAME_REGEX.test(trimmed))
      return 'Only letters, numbers, spaces, and hyphens are allowed'
    return undefined
  },
  budget(value: string): string | undefined {
    const trimmed = value.trim()
    if (!trimmed) return 'Budget is required'
    if (!INTEGER_REGEX.test(trimmed)) return 'Must be a whole number'
    return undefined
  },
  category(value: string): string | undefined {
    if (!CATEGORY_VALUES.includes(value)) return 'Pick a category'
    return undefined
  },
  teamMembers(values: string[]): string | undefined {
    if (!Array.isArray(values) || values.length === 0)
      return 'Pick at least one team member'
    return undefined
  },
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>

export const hasErrors = (errors: Record<string, string | undefined>) =>
  Object.values(errors).some((value) => Boolean(value))
