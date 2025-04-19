import Queue from "@root/data-structures/queue"
import Stack from "@root/data-structures/stack"
import type { EmailAddress, Gender, Nullable } from "@root/typescript-config/types"

type User = {
	name: string
	age: number
	gender: Gender
	email: Nullable<EmailAddress>
}

export const user1: User = {
	name: "John Doe",
	age: 30,
	gender: "male",
	email: "john@domain.com",
}

export const user2: User = {
	name: "Adam Joe",
	age: 16,
	gender: "male",
	email: "adam@domain.com",
}

export const user3: User = {
	name: "Alice Jackson",
	age: 25,
	gender: "female",
	email: "alice@domain.com",
}

const usersInStack = new Stack<User>()
usersInStack.push(user1)
usersInStack.push(user2)
usersInStack.push(user3)

const usersInQueue = new Queue<User>([user1, user2, user3])
usersInQueue.dequeue()
