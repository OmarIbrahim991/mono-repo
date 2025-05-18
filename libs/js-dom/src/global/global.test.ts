import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import {
	BrowserType,
	DeviceType,
	isBrowser,
	isNode,
	isJSDOM,
	getDeviceType,
	getBrowserType,
	isMobile,
	isTablet,
	isDesktop,
	isSafari,
	isChrome,
	isWebKit,
	isPWA,
	isWebView,
} from "./global"

const originalWindow = window
const originalNavigator = navigator

describe("Environment detection", () => {
	beforeEach(() => {
		vi.resetModules()
		vi.stubGlobal("window", originalWindow)
		vi.stubGlobal("navigator", originalNavigator)
	})

	afterEach(() => {
		vi.unstubAllGlobals()
	})

	describe("Environment checks", () => {
		it("should detect browser environment", () => {
			expect(isBrowser()).toBe(true)
		})

		it("should detect node environment", () => {
			expect(isNode()).toBe(!isBrowser())
		})

		it("should detect JSDOM environment", () => {
			expect(isJSDOM()).toBe(true)
		})
	})

	describe("Device type detection", () => {
		it("should return Desktop by default", () => {
			vi.stubGlobal("navigator", { userAgent: "" })
			expect(getDeviceType()).toBe(DeviceType.Desktop)
		})

		it("should detect mobile device", () => {
			vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 Mobile" })
			expect(getDeviceType()).toBe(DeviceType.Mobile)
			expect(isMobile()).toBe(true)
		})

		it("should detect tablet device", () => {
			vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 Tablet" })
			expect(getDeviceType()).toBe(DeviceType.Tablet)
			expect(isTablet()).toBe(true)
		})

		it("should detect desktop device", () => {
			vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 Desktop" })
			expect(getDeviceType()).toBe(DeviceType.Desktop)
			expect(isDesktop()).toBe(true)
		})
	})

	describe("Browser type detection", () => {
		it("should detect Safari", () => {
			vi.stubGlobal("navigator", { userAgent: "Safari" })
			expect(getBrowserType()).toBe(BrowserType.Safari)
			expect(isSafari()).toBe(true)
		})

		it("should detect Chrome", () => {
			vi.stubGlobal("window", { chrome: {}, navigator: { userAgent: "Chrome" } })
			expect(getBrowserType()).toBe(BrowserType.Chrome)
			expect(isChrome()).toBe(true)
		})

		it("should return Other for unknown browsers", () => {
			vi.stubGlobal("navigator", { userAgent: "Unknown" })
			expect(getBrowserType()).toBe(BrowserType.Other)
		})
	})

	describe("Special environment detection", () => {
		it("should detect WebKit browser", () => {
			vi.stubGlobal("navigator", { userAgent: "WebKit" })
			expect(isWebKit()).toBe(true)
		})

		it("should detect PWA", () => {
			vi.stubGlobal("window", {
				matchMedia: () => ({ matches: true }),
			})
			expect(isPWA()).toBe(true)
		})

		it("should detect WebView", () => {
			vi.stubGlobal("navigator", { userAgent: "WebView" })
			expect(isWebView()).toBe(true)
		})
	})
})
