import { expect, test } from "vitest"
import {
	isString,
	isNumber,
	isInteger,
	isFloat,
	isObject,
	isArray,
	isFunction,
	isPromise,
	isDate,
	isBigInt,
	isSymbol,
	isRegExp,
	isNull,
	isUndefined,
	isNullOrUndefined,
	isBoolean,
	isEmpty,
} from "./types.js"

test("isString - should identify strings", () => {
	expect(isString("hello")).toBe(true)
	expect(isString("")).toBe(true)
	expect(isString(123)).toBe(false)
	expect(isString(null)).toBe(false)
})

test("isNumber - should identify numbers", () => {
	expect(isNumber(123)).toBe(true)
	expect(isNumber(123.456)).toBe(true)
	expect(isNumber(Math.PI)).toBe(true)
	expect(isNumber(Number.NaN)).toBe(false)
	expect(isNumber("123")).toBe(false)
	expect(isNumber(null)).toBe(false)
})

test("isInteger - should identify integers", () => {
	expect(isInteger(123)).toBe(true)
	expect(isInteger(123.45)).toBe(false)
	expect(isInteger("123")).toBe(false)
	expect(isInteger(null)).toBe(false)
})

test("isFloat - should identify floating point numbers", () => {
	expect(isFloat(123.45)).toBe(true)
	expect(isFloat(123)).toBe(false)
	expect(isFloat("123.45")).toBe(false)
	expect(isFloat(Number.NaN)).toBe(false)
})

test("isObject - should identify objects", () => {
	expect(isObject({})).toBe(true)
	expect(isObject([])).toBe(true) // Arrays are objects
	expect(isObject(null)).toBe(false)
	expect(isObject(undefined)).toBe(false)
})

test("isArray - should identify arrays", () => {
	expect(isArray([])).toBe(true)
	expect(isArray([1, 2, 3])).toBe(true)
	expect(isArray({})).toBe(false)
	expect(isArray(null)).toBe(false)
})

test("isFunction - should identify functions", () => {
	expect(isFunction(() => {})).toBe(true)
	expect(isFunction(() => {})).toBe(true)
	expect(isFunction({})).toBe(false)
	expect(isFunction(null)).toBe(false)
})

test("isPromise - should identify promises", () => {
	expect(isPromise(Promise.resolve())).toBe(true)
	expect(isPromise(new Promise(() => {}))).toBe(true)
	expect(isPromise({})).toBe(false)
	expect(isPromise(null)).toBe(false)
})

test("isDate - should identify valid dates", () => {
	expect(isDate(new Date())).toBe(true)
	expect(isDate(new Date("invalid"))).toBe(false)
	expect(isDate({})).toBe(false)
	expect(isDate(null)).toBe(false)
})

test("isBigInt - should identify BigInt", () => {
	expect(isBigInt(BigInt(123))).toBe(true)
	expect(isBigInt(123n)).toBe(true)
	expect(isBigInt(123)).toBe(false)
	expect(isBigInt(null)).toBe(false)
})

test("isSymbol - should identify symbols", () => {
	expect(isSymbol(Symbol())).toBe(true)
	expect(isSymbol(Symbol("test"))).toBe(true)
	expect(isSymbol("symbol")).toBe(false)
	expect(isSymbol(null)).toBe(false)
})

test("isRegExp - should identify regular expressions", () => {
	expect(isRegExp(/test/)).toBe(true)
	expect(isRegExp(/test/)).toBe(true)
	expect(isRegExp("test")).toBe(false)
	expect(isRegExp(null)).toBe(false)
})

test("isNull - should identify null", () => {
	expect(isNull(null)).toBe(true)
	expect(isNull(undefined)).toBe(false)
	expect(isNull({})).toBe(false)
	expect(isNull(0)).toBe(false)
})

test("isUndefined - should identify undefined", () => {
	expect(isUndefined(undefined)).toBe(true)
	expect(isUndefined(null)).toBe(false)
	expect(isUndefined({})).toBe(false)
	expect(isUndefined(0)).toBe(false)
})

test("isNullOrUndefined - should identify null or undefined", () => {
	expect(isNullOrUndefined(null)).toBe(true)
	expect(isNullOrUndefined(undefined)).toBe(true)
	expect(isNullOrUndefined({})).toBe(false)
	expect(isNullOrUndefined(0)).toBe(false)
})

test("isBoolean - should identify booleans", () => {
	expect(isBoolean(true)).toBe(true)
	expect(isBoolean(false)).toBe(true)
	expect(isBoolean(1)).toBe(false)
	expect(isBoolean("true")).toBe(false)
})

test("isEmpty - should identify empty values", () => {
	expect(isEmpty(null)).toBe(true)
	expect(isEmpty(undefined)).toBe(true)
	expect(isEmpty("")).toBe(true)
	expect(isEmpty(" ")).toBe(true)
	expect(isEmpty([])).toBe(true)
	expect(isEmpty({})).toBe(true)
	expect(isEmpty("test")).toBe(false)
	expect(isEmpty([1])).toBe(false)
	expect(isEmpty({ a: 1 })).toBe(false)
})
