// Nullable types
export type Nullable<T> = T | null
export type Undefined<T> = T | undefined
export type Optional<T> = T | null | undefined
export type NullOrUndefined = null | undefined

// String types
export type Email = `${string}@${string}.${string}`
export type Gender = "male" | "female"
export type GenderShort = "m" | "f"
export type YesNo = "yes" | "no"
export type YesNoShort = "y" | "n"

// Array types
export type ArrayElement<T> = T extends Array<infer U> ? U : never
export type NonEmptyArray<T> = [T, ...T[]]
