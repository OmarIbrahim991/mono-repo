/**
 * Common utility types for TypeScript projects
 */

// Nullable and Optional types
/** Represents a type that can be null */
export type Nullable<T> = T | null

/** Represents a type that can be undefined */
export type Optional<T> = T | undefined

/** Represents a type that can be null or undefined */
export type Maybe<T> = T | null | undefined

// Function types
/** Represents a generic function type with unknown parameters and return type */
export type GenericFunction = (...args: unknown[]) => unknown

/** Represents a void function with unknown parameters */
export type VoidFunction = (...args: unknown[]) => void

/** Represents a void function with no parameters */
export type NoParamsVoidFunction = () => void

/** Represents an async function that returns a value */
export type AsyncFunction<T = unknown> = (...args: unknown[]) => Promise<T>

/** Represents an async function that returns void */
export type AsyncVoidFunction = AsyncFunction<void>

// String literal types
/** Represents an email address format */
export type EmailAddress = `${string}@${string}.${string}`

/** Represents binary gender options */
export type Gender = 'male' | 'female'
export type GenderCode = 'M' | 'F'

/** Represents yes/no options */
export type YesNo = 'yes' | 'no'
export type YesNoCode = 'Y' | 'N'

// Array types
/** Extracts the type of an array's elements */
export type ArrayElement<T extends readonly unknown[]> = T extends readonly (infer U)[] ? U : never

/** Represents a non-empty array of any type */
export type NonEmptyArray<T> = [T, ...T[]]

/** Common non-empty array type aliases */
export type NonEmptyStringArray = NonEmptyArray<string>
export type NonEmptyNumberArray = NonEmptyArray<number>
export type NonEmptyBooleanArray = NonEmptyArray<boolean>

// Object types
/** Represents valid object key types */
export type ObjectKey = string | number | symbol

/** Gets all values from an object type */
export type ObjectValues<T extends object> = T[keyof T]

/** Gets all keys from an object type */
export type ObjectKeys<T extends object> = keyof T

/** Represents object entries as tuples */
export type ObjectEntries<T extends object> = Array<[keyof T, T[keyof T]]>

/** Represents object entries with a specific value type */
export type ObjectEntriesWithValue<T extends object, V> = Array<[keyof T, V]>
