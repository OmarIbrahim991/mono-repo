/**
 * Collection of type checking helper functions.
 * These functions provide type guards and type checking utilities.
 */

/**
 * Checks if a value is a string.
 * @param value Value to check
 * @returns True if value is a string
 */
export const isString = (value: unknown): value is string => typeof value === "string"

/**
 * Checks if a value is a valid number (not NaN).
 * @param value Value to check
 * @returns True if value is a number and not NaN
 */
export const isNumber = (value: unknown): value is number => typeof value === "number" && !Number.isNaN(value)

/**
 * Checks if a value is an integer.
 * @param value Value to check
 * @returns True if value is an integer
 */
export const isInteger = (value: unknown): value is number => Number.isInteger(value)

/**
 * Checks if a value is a floating point number.
 * @param value Value to check
 * @returns True if value is a float (number but not integer)
 */
export const isFloat = (value: unknown): value is number => isNumber(value) && !Number.isInteger(value)

/**
 * Checks if a value is an object (not null).
 * @param value Value to check
 * @returns True if value is an object
 */
export const isObject = (value: unknown): value is object => typeof value === "object" && value !== null

/**
 * Checks if a value is an array.
 * @template T Type of array elements
 * @param value Value to check
 * @returns True if value is an array
 */
export const isArray = <T>(value: unknown): value is T[] => Array.isArray(value)

/**
 * Checks if a value is a function.
 * @param value Value to check
 * @returns True if value is a function
 */
export const isFunction = (value: unknown): value is (...args: unknown[]) => unknown => typeof value === "function"

/**
 * Checks if a value is a Promise.
 * @param value Value to check
 * @returns True if value is a Promise
 */
export const isPromise = (value: unknown): value is Promise<unknown> => value instanceof Promise

/**
 * Checks if a value is a valid Date object.
 * @param value Value to check
 * @returns True if value is a valid Date
 */
export const isDate = (value: unknown): value is Date => value instanceof Date && !Number.isNaN(value.getTime())

/**
 * Checks if a value is a BigInt.
 * @param value Value to check
 * @returns True if value is a BigInt
 */
export const isBigInt = (value: unknown): value is bigint => typeof value === "bigint"

/**
 * Checks if a value is a Symbol.
 * @param value Value to check
 * @returns True if value is a Symbol
 */
export const isSymbol = (value: unknown): value is symbol => typeof value === "symbol"

/**
 * Checks if a value is a RegExp object.
 * @param value Value to check
 * @returns True if value is a RegExp
 */
export const isRegExp = (value: unknown): value is RegExp => value instanceof RegExp

/**
 * Checks if a value is null.
 * @param value Value to check
 * @returns True if value is null
 */
export const isNull = (value: unknown): value is null => value === null

/**
 * Checks if a value is undefined.
 * @param value Value to check
 * @returns True if value is undefined
 */
export const isUndefined = (value: unknown): value is undefined => value === undefined

/**
 * Checks if a value is null or undefined.
 * @param value Value to check
 * @returns True if value is null or undefined
 */
export const isNullOrUndefined = (value: unknown): value is null | undefined => isNull(value) || isUndefined(value)

/**
 * Checks if a value is a boolean.
 * @param value Value to check
 * @returns True if value is a boolean
 */
export const isBoolean = (value: unknown): value is boolean => typeof value === "boolean"

/**
 * Checks if a value is empty.
 * - For strings: returns true if length is 0 after trimming
 * - For arrays: returns true if length is 0
 * - For objects: returns true if no own enumerable properties
 * - For null/undefined: returns true
 * @param value Value to check
 * @returns True if value is considered empty
 */
export const isEmpty = (value: unknown): boolean => {
	if (isNullOrUndefined(value)) return true
	if (isString(value)) return value.trim().length === 0
	if (isArray(value)) return value.length === 0
	if (isObject(value)) return Object.keys(value).length === 0
	return false
}
