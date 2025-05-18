import { defineConfig } from "vitest/config"

export default defineConfig({
	test: {
		environment: "jsdom",
		// You can add other Vitest configurations here as needed
		// globals: true, // Example: if you want global APIs
		// setupFiles: './src/setupTests.ts', // Example: setup file
	},
})
