import { expect, test } from "vitest"
import { user1 } from "./index"

test("Age is above 18", () => {
	expect(user1.age).toBeGreaterThanOrEqual(18)
})
