type user = {
	name: string
	age: number
	gender: "male" | "female"
	email: string
}

export const user1: user = {
	name: "John Doe",
	age: 30,
	gender: "male",
	email: "john@domain.com",
}

console.info(user1)
