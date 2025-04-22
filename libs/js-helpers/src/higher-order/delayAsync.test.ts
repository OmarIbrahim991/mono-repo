import { expect, test, vi } from "vitest"
import { delayAsync } from "./delayAsync.js"

test("delayAsync - should execute function after specified delay", async () => {
	vi.useFakeTimers()
	const fn = vi.fn().mockResolvedValue("test")
	const promise = delayAsync(fn, 1000)

	expect(fn).not.toHaveBeenCalled()

	await vi.advanceTimersByTimeAsync(1000)
	const result = await promise

	expect(fn).toHaveBeenCalledTimes(1)
	expect(result).toBe("test")
	vi.useRealTimers()
})

test("delayAsync - should work with sync functions", async () => {
	vi.useFakeTimers()
	const fn = vi.fn().mockReturnValue("test")
	const promise = delayAsync(fn, 500)

	await vi.advanceTimersByTimeAsync(500)
	const result = await promise

	expect(fn).toHaveBeenCalledTimes(1)
	expect(result).toBe("test")
	vi.useRealTimers()
})

test("delayAsync - should throw error for negative delay", async () => {
	await expect(delayAsync(() => "test", -100)).rejects.toThrow("Delay must be non-negative")
})

test("delayAsync - should propagate function errors", async () => {
	vi.useFakeTimers()
	const error = new Error("Test error")
	const fn = vi.fn().mockRejectedValue(error)
	const promise = delayAsync(fn, 100)
	const rejectionAssertion = expect(promise).rejects.toThrow("Test error")

	await vi.advanceTimersByTimeAsync(100)
	await rejectionAssertion

	vi.useRealTimers()
})
