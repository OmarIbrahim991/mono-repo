import type { Email, Gender, Nullable } from "@root/typescript-config/types"

type User = {
	name: string
	age: number
	gender: Gender
	email: Nullable<Email>
}

export const user1: User = {
	name: "John Doe",
	age: 30,
	gender: "male",
	email: "john@domain.com",
}

const users: User[] = []
users.push(user1)

console.info(users)
