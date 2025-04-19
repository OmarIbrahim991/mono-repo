import { expect, test, vi } from "vitest"
import { throttle } from "./throttle.js"

test("throttle - should call function immediately and then after limit", async () => {
	vi.useFakeTimers()
	const fn = vi.fn()
	const throttledFn = throttle(fn, 100)

	// First call should execute immediately
	throttledFn()
	expect(fn).toHaveBeenCalledTimes(1)

	// These calls should be throttled
	throttledFn()
	throttledFn()
	expect(fn).toHaveBeenCalledTimes(1)

	// Advance time past the limit
	await vi.advanceTimersByTimeAsync(100)

	// Next call should execute
	throttledFn()
	expect(fn).toHaveBeenCalledTimes(2)

	vi.useRealTimers()
})

test("throttle - should use first arguments within throttle period", async () => {
	vi.useFakeTimers()
	const fn = vi.fn()
	const throttledFn = throttle(fn, 100)

	throttledFn("first")
	throttledFn("second")
	throttledFn("third")

	expect(fn).toHaveBeenCalledTimes(1)
	expect(fn).toHaveBeenCalledWith("first")

	await vi.advanceTimersByTimeAsync(100)
	throttledFn("fourth")

	expect(fn).toHaveBeenCalledTimes(2)
	expect(fn).toHaveBeenLastCalledWith("fourth")

	vi.useRealTimers()
})

test("throttle - should maintain context", async () => {
	vi.useFakeTimers()
	const context = { value: 42 }
	const fn = vi.fn(function (this: typeof context) {
		return this.value
	})

	const throttledFn = throttle(fn, 100)
	throttledFn.call(context)

	expect(fn).toHaveBeenCalledTimes(1)
	expect(fn.mock.instances[0]).toBe(context)

	vi.useRealTimers()
})
