// Extended window interface to include framework-specific properties
export interface ExtendedWindow extends Window {
	chrome?: unknown
	ReactNativeWebView?: unknown
	cordova?: unknown
	Capacitor?: unknown
	Ionic?: unknown
	__onLiveSyncCore?: unknown
}

// Extended navigator interface to include standalone property
export interface ExtendedNavigator extends Navigator {
	standalone?: boolean
}

/**
 * Enum for browser types
 */
export enum BrowserType {
	Safari = "safari",
	Chrome = "chrome",
	Firefox = "firefox",
	Edge = "edge",
	IE = "ie",
	Opera = "opera",
	OperaGX = "operagx",
	Brave = "brave",
	Samsung = "samsung",
	DuckDuckGo = "duckduckgo",
	Other = "other",
}

/**
 * Enum for device types
 */
export enum DeviceType {
	Mobile = "mobile",
	Tablet = "tablet",
	Desktop = "desktop",
}

/**
 * Type guard to check if code is running in a browser environment
 * @returns {boolean} True if running in a browser environment
 */
export const isBrowser = (): boolean => typeof window !== "undefined"

/**
 * Type guard to check if code is running in Node.js environment
 * @returns {boolean} True if running in Node.js environment
 */
export const isNode = (): boolean => !isBrowser()

/**
 * Safely access window object with type checking
 * @returns {Window & typeof globalThis | undefined}
 */
const getWindow = (): (Window & typeof globalThis) | undefined => {
	return isBrowser() ? window : undefined
}

/**
 * Safely access navigator object with type checking
 * @returns {Navigator | undefined}
 */
const getNavigator = (): Navigator | undefined => {
	const win = getWindow()
	return win?.navigator
}

/**
 * Type guard to check if running in JSDOM environment
 * @returns {boolean} True if running in JSDOM
 */
export const isJSDOM = (): boolean => {
	const win = getWindow()
	return Boolean(win?.document?.createElement)
}

/**
 * Type guard to check if running in React Native environment
 * @returns {boolean} True if running in React Native
 */
export const isReactNative = (): boolean => {
	const nav = getNavigator()
	return Boolean(nav?.product === "ReactNative")
}

/**
 * Type guard to check if running in a web browser environment
 * @returns {boolean} True if running in a web browser
 */
export const isWeb = (): boolean => isJSDOM()

/**
 * Type guard to check if running in Electron
 * @returns {boolean} True if running in Electron
 */
export const isElectron = (): boolean => {
	const nav = getNavigator()
	return Boolean(nav?.userAgent?.includes("Electron"))
}

/**
 * Get the current device type based on user agent
 * @returns {DeviceType} The detected device type
 */
export const getDeviceType = (): DeviceType => {
	const nav = getNavigator()
	if (!nav?.userAgent) return DeviceType.Desktop

	if (/Tablet|iPad/i.test(nav.userAgent)) {
		return DeviceType.Tablet
	}
	if (/Mobi|Android/i.test(nav.userAgent)) {
		return DeviceType.Mobile
	}
	return DeviceType.Desktop
}

/**
 * Type guard to check if running on a mobile device
 * @returns {boolean} True if running on a mobile device
 */
export const isMobile = (): boolean => getDeviceType() === DeviceType.Mobile

/**
 * Type guard to check if running on a tablet device
 * @returns {boolean} True if running on a tablet device
 */
export const isTablet = (): boolean => getDeviceType() === DeviceType.Tablet

/**
 * Type guard to check if running on a desktop device
 * @returns {boolean} True if running on a desktop device
 */
export const isDesktop = (): boolean => getDeviceType() === DeviceType.Desktop

/**
 * Get the current browser type based on user agent and browser features
 * Uses more reliable detection methods when available
 * @returns {BrowserType} The detected browser type
 */
export const getBrowserType = (): BrowserType => {
	const nav = getNavigator()
	if (!nav?.userAgent) return BrowserType.Other

	// Use feature detection when possible
	const win = getWindow() as ExtendedWindow | undefined
	if (win?.chrome) {
		if (nav.userAgent.includes("Edg")) return BrowserType.Edge
		if (nav.userAgent.includes("OPR") || nav.userAgent.includes("Opera")) {
			return nav.userAgent.includes("GX") ? BrowserType.OperaGX : BrowserType.Opera
		}
		if (nav.userAgent.includes("Chrome")) return BrowserType.Chrome
	}

	if (nav.userAgent.includes("Firefox")) return BrowserType.Firefox
	if (nav.userAgent.includes("Safari") && !nav.userAgent.includes("Chrome")) return BrowserType.Safari
	if (nav.userAgent.includes("MSIE") || nav.userAgent.includes("Trident")) return BrowserType.IE
	if (nav.userAgent.includes("Brave")) return BrowserType.Brave
	if (nav.userAgent.includes("SamsungBrowser")) return BrowserType.Samsung
	if (nav.userAgent.includes("DuckDuckGo")) return BrowserType.DuckDuckGo

	return BrowserType.Other
}

// Browser-specific checks using the new getBrowserType function
export const isSafari = (): boolean => getBrowserType() === BrowserType.Safari
export const isChrome = (): boolean => getBrowserType() === BrowserType.Chrome
export const isFirefox = (): boolean => getBrowserType() === BrowserType.Firefox
export const isIE = (): boolean => getBrowserType() === BrowserType.IE
export const isEdge = (): boolean => getBrowserType() === BrowserType.Edge
export const isOpera = (): boolean => getBrowserType() === BrowserType.Opera
export const isOperaGX = (): boolean => getBrowserType() === BrowserType.OperaGX
export const isBrave = (): boolean => getBrowserType() === BrowserType.Brave
export const isDuckDuckGo = (): boolean => getBrowserType() === BrowserType.DuckDuckGo

/**
 * Type guard to check if running in a PWA
 * @returns {boolean} True if running in a PWA
 */
export const isPWA = (): boolean => {
	const win = getWindow()
	return Boolean(
		win?.matchMedia?.("(display-mode: standalone)").matches ||
			(win?.navigator as ExtendedNavigator)?.standalone === true,
	)
}

/**
 * Type guard to check if running in a WebView
 * @returns {boolean} True if running in a WebView
 */
export const isWebView = (): boolean => {
	const nav = getNavigator()
	const win = getWindow() as ExtendedWindow | undefined
	return Boolean(nav?.userAgent?.includes("WebView") || nav?.userAgent?.includes("wv") || win?.ReactNativeWebView)
}

// Framework-specific checks
export const isCordova = (): boolean => Boolean((getWindow() as ExtendedWindow)?.cordova)
export const isCapacitor = (): boolean => Boolean((getWindow() as ExtendedWindow)?.Capacitor)
export const isIonic = (): boolean => Boolean((getWindow() as ExtendedWindow)?.Ionic)
export const isNativeScript = (): boolean => Boolean((getWindow() as ExtendedWindow)?.__onLiveSyncCore)
export const isReactNativeWeb = (): boolean => {
	const nav = getNavigator()
	return Boolean(nav?.userAgent?.includes("ReactNativeWeb"))
}

/**
 * Type guard to check if running in a WebKit-based browser
 * @returns {boolean} True if running in a WebKit-based browser
 */
export const isWebKit = (): boolean => {
	const nav = getNavigator()
	return Boolean(nav?.userAgent?.includes("WebKit"))
}

export const isWebKitMobile = (): boolean => isWebKit() && isMobile()
export const isWebKitTablet = (): boolean => isWebKit() && isTablet()
export const isWebKitDesktop = (): boolean => isWebKit() && isDesktop()
export const isWebKitPWA = (): boolean => isWebKit() && isPWA()
