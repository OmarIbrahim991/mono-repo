// Type checking helpers
export const isString = (value: unknown): value is string => typeof value === "string"

export const isNumber = (value: unknown): value is number => typeof value === "number" && !Number.isNaN(value)

export const isInteger = (value: unknown): value is number => Number.isInteger(value)

export const isFloat = (value: unknown): value is number => isNumber(value) && !Number.isInteger(value)

export const isObject = (value: unknown): value is object => typeof value === "object" && value !== null

export const isArray = <T>(value: unknown): value is T[] => Array.isArray(value)

export const isFunction = (value: unknown): value is (...args: unknown[]) => unknown => typeof value === "function"

export const isPromise = (value: unknown): value is Promise<unknown> => value instanceof Promise

export const isDate = (value: unknown): value is Date => value instanceof Date && !Number.isNaN(value.getTime())

export const isBigInt = (value: unknown): value is bigint => typeof value === "bigint"

export const isSymbol = (value: unknown): value is symbol => typeof value === "symbol"

export const isRegExp = (value: unknown): value is RegExp => value instanceof RegExp

export const isNull = (value: unknown): value is null => value === null

export const isUndefined = (value: unknown): value is undefined => value === undefined

export const isNullOrUndefined = (value: unknown): value is null | undefined => isNull(value) || isUndefined(value)

export const isBoolean = (value: unknown): value is boolean => typeof value === "boolean"

export const isEmpty = (value: unknown): boolean => {
	if (isNullOrUndefined(value)) return true
	if (isString(value)) return value.trim().length === 0
	if (isArray(value)) return value.length === 0
	if (isObject(value)) return Object.keys(value).length === 0
	return false
}
