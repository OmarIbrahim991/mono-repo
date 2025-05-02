import { describe, expect, it, vi, beforeEach } from "vitest"
import { renderHook, act } from "@testing-library/react"
import { useFetch } from "./useFetch"

describe("useFetch", () => {
	const mockData = { test: "data" }
	const mockError = new Error("API Error")

	beforeEach(() => {
		vi.resetAllMocks()
		window.fetch = vi.fn()
	})

	it("should initialize with loading state", () => {
		const { result } = renderHook(() => useFetch("https://api.example.com"))

		expect(result.current.loading).toBe(true)
		expect(result.current.data).toBeNull()
		expect(result.current.error).toBeNull()
	})

	it("should handle successful data fetching", async () => {
		vi.mocked(window.fetch).mockResolvedValueOnce({
			ok: true,
			json: () => Promise.resolve(mockData),
		} as Response)

		const { result } = renderHook(() => useFetch<typeof mockData>("https://api.example.com"))

		expect(result.current.loading).toBe(true)

		await act(async () => {
			await new Promise((resolve) => setTimeout(resolve, 0))
		})

		expect(result.current.loading).toBe(false)
		expect(result.current.data).toEqual(mockData)
		expect(result.current.error).toBeNull()
	})

	it("should handle network errors", async () => {
		vi.mocked(window.fetch).mockRejectedValueOnce(mockError)

		const { result } = renderHook(() => useFetch("https://api.example.com"))

		await act(async () => {
			await new Promise((resolve) => setTimeout(resolve, 0))
		})

		expect(result.current.loading).toBe(false)
		expect(result.current.data).toBeNull()
		expect(result.current.error).toBeInstanceOf(Error)
	})

	it("should handle non-ok responses", async () => {
		vi.mocked(window.fetch).mockResolvedValueOnce({
			ok: false,
			status: 404,
			json: () => Promise.resolve({ message: "Not found" }),
		} as Response)

		const { result } = renderHook(() => useFetch("https://api.example.com"))

		await act(async () => {
			await new Promise((resolve) => setTimeout(resolve, 0))
		})

		expect(result.current.loading).toBe(false)
		expect(result.current.data).toBeNull()
		expect(result.current.error?.message).toContain("Network response was not ok")
	})

	it("should refetch when refetch is called", async () => {
		const mockFetch = vi.mocked(window.fetch)
		mockFetch
			.mockResolvedValueOnce({
				ok: true,
				json: () => Promise.resolve({ first: "response" }),
			} as Response)
			.mockResolvedValueOnce({
				ok: true,
				json: () => Promise.resolve({ second: "response" }),
			} as Response)

		const { result } = renderHook(() => useFetch("https://api.example.com"))

		await act(async () => {
			await new Promise((resolve) => setTimeout(resolve, 0))
		})

		expect(result.current.data).toEqual({ first: "response" })

		await act(async () => {
			result.current.refetch()
			await new Promise((resolve) => setTimeout(resolve, 0))
		})

		expect(result.current.data).toEqual({ second: "response" })
		expect(mockFetch).toHaveBeenCalledTimes(2)
	})

	it("should pass fetch options correctly", async () => {
		const options = {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ foo: "bar" }),
		}

		vi.mocked(window.fetch).mockResolvedValueOnce({
			ok: true,
			json: () => Promise.resolve(mockData),
		} as Response)

		renderHook(() => useFetch("https://api.example.com", options))

		expect(window.fetch).toHaveBeenCalledWith("https://api.example.com", expect.objectContaining(options))
	})
})
