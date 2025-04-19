import { expect, test, vi } from "vitest"
import { debounce } from "./debounce.js"

test("debounce - should call function only once after wait time", async () => {
	vi.useFakeTimers()
	const fn = vi.fn()
	const debouncedFn = debounce(fn, 100)

	// Call multiple times in succession
	debouncedFn()
	debouncedFn()
	debouncedFn()

	// Function should not have been called yet
	expect(fn).not.toHaveBeenCalled()

	// Fast forward time
	await vi.advanceTimersByTimeAsync(100)

	// Function should have been called exactly once
	expect(fn).toHaveBeenCalledTimes(1)

	vi.useRealTimers()
})

test("debounce - should use latest arguments", async () => {
	vi.useFakeTimers()
	const fn = vi.fn()
	const debouncedFn = debounce(fn, 100)

	debouncedFn("first")
	debouncedFn("second")
	debouncedFn("third")

	await vi.advanceTimersByTimeAsync(100)

	expect(fn).toHaveBeenCalledWith("third")
	expect(fn).toHaveBeenCalledTimes(1)

	vi.useRealTimers()
})

test("debounce - should maintain context", async () => {
	vi.useFakeTimers()
	const context = { value: 42 }
	const fn = vi.fn(function (this: typeof context) {
		return this.value
	})

	const debouncedFn = debounce(fn, 100)
	debouncedFn.call(context)

	await vi.advanceTimersByTimeAsync(100)

	expect(fn).toHaveBeenCalledTimes(1)
	expect(fn.mock.instances[0]).toBe(context)

	vi.useRealTimers()
})
