import { useEffect, useState, useCallback } from "react"
import type { Nullable } from "@root/typescript-config/types"

/**
 * A React hook for making HTTP requests with built-in state management for loading, error, and data states.
 * Includes automatic cleanup on unmount and request cancellation support.
 *
 * @template T - The expected type of the response data
 * @param {string} url - The URL to fetch from
 * @param {RequestInit} [options] - Optional fetch options (headers, method, body, etc.)
 * @returns {UseFetchResult<T>} An object containing the request state
 * @property {Nullable<T>} data - The response data, null if not yet loaded or on error
 * @property {boolean} loading - Whether the request is currently in progress
 * @property {Nullable<Error>} error - Any error that occurred during the fetch, null if successful
 * @property {() => void} refetch - Function to manually trigger a new fetch request
 */

type UseFetchResult<T> = {
	data: Nullable<T>
	loading: boolean
	error: Nullable<Error>
	refetch: () => void
}

export const useFetch = <T = unknown>(url: string, options?: RequestInit): UseFetchResult<T> => {
	const [data, setData] = useState<Nullable<T>>(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<Nullable<Error>>(null)

	const optionsString = JSON.stringify(options)

	const [fetchTrigger, setFetchTrigger] = useState(0)
	const refetch = useCallback(() => {
		setFetchTrigger((prev) => prev + 1)
	}, [])

	useEffect(() => {
		const abortController = new AbortController()
		let isMounted = true

		const fetchData = async () => {
			setLoading(true)
			setError(null)

			try {
				const parsedOptions = optionsString ? JSON.parse(optionsString) : undefined
				const fetchOptions: RequestInit = {
					...parsedOptions,
					signal: abortController.signal,
				}

				const response = await fetch(url, fetchOptions)

				if (!isMounted) return

				if (!response.ok) {
					let errorPayload: unknown = null
					try {
						errorPayload = await response.json()
					} catch (_e) {
						// Ignore if response body is not JSON or empty
					}
					throw new Error(
						`Network response was not ok. Status: ${response.status}${errorPayload ? ` - ${JSON.stringify(errorPayload)}` : ""}`,
					)
				}

				const result = (await response.json()) as T

				if (isMounted) {
					setData(result)
					setError(null)
				}
			} catch (error: unknown) {
				console.info(`Error on attempt number ${fetchTrigger}`)
				if (!isMounted) return

				if (error instanceof Error && error.name === "AbortError") {
					console.info("Fetch aborted")
					return
				}

				if (isMounted) {
					if (error instanceof Error) {
						setError(error)
					} else {
						setError(new Error("An unknown error occurred"))
					}
					setData(null)
				}
			} finally {
				if (isMounted) {
					setLoading(false)
				}
			}
		}

		void fetchData()

		return () => {
			isMounted = false
			abortController.abort()
		}
	}, [url, optionsString, fetchTrigger])

	return { data, loading, error, refetch }
}
