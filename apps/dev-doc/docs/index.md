# Dev. Documentation

***

## Data Structures Library

This documentation covers the data structures available in the `@root/data-structures` library.

***

### Stack

A last-in-first-out (LIFO) data structure implementation.

#### Methods
- `push(item: T)`: Adds an item to the top of the stack
- `pop()`: Removes and returns the top item from the stack
- `peek()`: Returns the top item without removing it
- `isEmpty()`: Returns true if the stack is empty
- `size()`: Returns the number of items in the stack
- `copy()`: Creates a deep copy of the stack
- `getItems()`: Returns a copy of the internal array storing the stack elements

***

### Queue

A first-in-first-out (FIFO) data structure implementation.

#### Methods
- `enqueue(item: T)`: Adds an item to the back of the queue
- `dequeue()`: Removes and returns the front item from the queue
- `peek()`: Returns the front item without removing it
- `isEmpty()`: Returns true if the queue is empty
- `size()`: Returns the number of items in the queue
- `copy()`: Creates a deep copy of the queue
- `getItems()`: Returns a copy of the internal array storing the queue elements

***

### LinkedList

A singly linked list implementation.

#### Methods
- `append(item: T)`: Adds an item to the end of the list
- `prepend(item: T)`: Adds an item to the beginning of the list
- `delete(item: T)`: Removes the first occurrence of an item
- `find(item: T)`: Returns the node containing the item or null if not found
- `getSize()`: Returns the number of items in the list
- `getHead()`: Returns the first node in the list
- `getTail()`: Returns the last node in the list
- `toArray()`: Converts the list to an array
- `toString()`: Returns a string representation of the list
- `insertAt(index: number, item: T)`: Inserts an item at the specified index
- `removeNodeAt(index: number)`: Removes the node at the specified index
- `getNodeAt(index: number)`: Gets the node at the specified index
- `detectCycle()`: Checks if the list contains a cycle
- `copy()`: Creates a deep copy of the list
- `clear()`: Removes all items from the list

***

### DoublyLinkedList

A doubly linked list implementation where nodes have references to both next and previous nodes.

#### Methods
- `append(item: T)`: Adds an item to the end of the list
- `prepend(item: T)`: Adds an item to the beginning of the list
- `delete(item: T)`: Removes the first occurrence of an item
- `find(item: T)`: Returns the node containing the item or null if not found
- `getSize()`: Returns the number of items in the list
- `getHead()`: Returns the first node in the list
- `getTail()`: Returns the last node in the list
- `toArray()`: Converts the list to an array
- `toString()`: Returns a string representation of the list with nodes connected by " <-> "
- `insertAt(index: number, item: T)`: Inserts an item at the specified index
- `removeNodeAt(index: number)`: Removes the node at the specified index
- `getNodeAt(index: number)`: Gets the node at the specified index
- `searchNode(predicate: (data: T) => boolean)`: Finds a node that satisfies the given predicate
- `detectCycle()`: Checks if the list contains a cycle
- `copy()`: Creates a deep copy of the list
- `clear()`: Removes all items from the list

***

All data structures are generic and can work with any data type T. The implementations include proper error handling for operations like accessing empty structures or invalid indices.

***

***

## JS Helpers Library

The `@root/js-helpers` library provides a comprehensive set of utility functions for common JavaScript/TypeScript operations.

***

### Array Helpers

Functions for array manipulation:

- `chunk<T>(array: T[], size: number)`: Splits array into chunks of specified size
- `unique<T>(array: T[])`: Returns array with duplicate values removed
- `groupBy<T>(array: T[], key: keyof T)`: Groups array items by specified key

***

### String Helpers

String manipulation utilities:

- `capitalize(str: string)`: Capitalizes first letter of string
- `camelToKebab(str: string)`: Converts camelCase to kebab-case
- `kebabToCamel(str: string)`: Converts kebab-case to camelCase
- `truncate(str: string, length: number, ending = "...")`: Truncates string to specified length

***

### Number Helpers

Numeric operation utilities:

- `round(num: number, decimals = 0)`: Rounds number to specified decimal places
- `formatNumber(num: number, options?: Intl.NumberFormatOptions)`: Formats number according to locale
- `clamp(num: number, min: number, max: number)`: Constrains number within bounds

***

### Date Helpers

Date manipulation utilities:

- `formatDate(date: Date, format = "YYYY-MM-DD")`: Formats date according to pattern
- `addDays(date: Date, days: number)`: Adds/subtracts days from date
- `isDateBetween(date: Date, start: Date, end: Date)`: Checks if date is within range

***

### Object Helpers

Object manipulation utilities:

- `pick<T, K extends keyof T>(obj: T, keys: K[])`: Creates object with only specified keys
- `omit<T, K extends keyof T>(obj: T, keys: K[])`: Creates object without specified keys
- `deepClone<T>(obj: T)`: Creates deep copy of object

***

### Validation Helpers

Data validation utilities:

- `isEmail(email: string)`: Validates email address format
- `canParseUrl(str: string)`: Checks if string is valid URL
- `isStrongPassword(password: string)`: Validates password strength

***

### Type Checking Helpers

Type validation utilities:

- `isString(value: unknown)`: Checks if value is string
- `isNumber(value: unknown)`: Checks if value is number
- `isInteger(value: unknown)`: Checks if value is integer
- `isFloat(value: unknown)`: Checks if value is float
- `isObject(value: unknown)`: Checks if value is object
- `isArray<T>(value: unknown)`: Checks if value is array
- `isFunction(value: unknown)`: Checks if value is function
- `isPromise(value: unknown)`: Checks if value is Promise
- `isDate(value: unknown)`: Checks if value is valid Date
- `isBigInt(value: unknown)`: Checks if value is BigInt
- `isSymbol(value: unknown)`: Checks if value is Symbol
- `isRegExp(value: unknown)`: Checks if value is RegExp
- `isNull(value: unknown)`: Checks if value is null
- `isUndefined(value: unknown)`: Checks if value is undefined
- `isNullOrUndefined(value: unknown)`: Checks if value is null or undefined
- `isBoolean(value: unknown)`: Checks if value is boolean
- `isEmpty(value: unknown)`: Checks if value is empty

***

### Higher-Order Functions

Function wrappers:

- `debounce<T extends Function>(func: T, wait: number)`: Creates debounced function
- `throttle<T extends Function>(func: T, limit: number)`: Creates throttled function
- `delayAsync<T>(func: () => T | Promise<T>, delay: number)`: Executes a function after a specified delay and returns a Promise

***

### Random Helpers

Random value generators:

- `getRandomInt(min: number, max: number)`: Generates random integer
- `getRandomFloat(min: number, max: number)`: Generates random float
- `getRandomBoolean()`: Generates random boolean
- `getRandomString(length: number)`: Generates random string
- `getRandomHexColor()`: Generates random hex color
- `getRandomRGBColor()`: Generates random RGB color
- `getRandomRGBAColor(alpha: number)`: Generates random RGBA color
- `getRandomHSLColor()`: Generates random HSL color
- `getRandomHSLAColor(alpha: number)`: Generates random HSLA color
- `getRandomDate(start: Date, end: Date)`: Generates random date in range
