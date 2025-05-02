# Dev. Documentation

***

## Data Structures Library

This documentation covers the data structures available in the `@root/data-structures` library. All data structures are generic and can be used with any data type T. The implementations include robust error handling for operations like accessing empty structures or invalid indices.

***

### Stack

A generic Stack (LIFO - Last In First Out) data structure implementation that supports basic stack operations. Each operation maintains a pointer to the top element for efficient access.

#### Methods
- `constructor(arr?: T[])`: Creates a new Stack, optionally initialized with given elements
- `push(item: T)`: Adds an element to the top of the stack
- `pop()`: Removes and returns the top element from the stack. Throws an error if the stack is empty
- `peek()`: Returns the top element without removing it. Throws an error if the stack is empty
- `isEmpty()`: Returns true if the stack has no elements
- `size()`: Returns the number of elements in the stack
- `copy()`: Creates a deep copy of the stack with the same elements
- `getItems()`: Returns a copy of the internal array storing the stack elements (bottom to top)

***

### Queue

A generic Queue (FIFO - First In First Out) data structure implementation that maintains efficient front and back operations.

#### Methods
- `constructor(arr?: T[])`: Creates a new Queue, optionally initialized with given elements
- `enqueue(item: T)`: Adds an element to the back of the queue
- `dequeue()`: Removes and returns the front element from the queue. Throws an error if the queue is empty
- `peek()`: Returns the front element without removing it. Throws an error if the queue is empty
- `isEmpty()`: Returns true if the queue has no elements
- `size()`: Returns the number of elements in the queue
- `copy()`: Creates a deep copy of the queue with the same elements
- `getItems()`: Returns a copy of the internal array storing the queue elements (front to back)

***

### LinkedList

A generic Singly Linked List implementation where each node points to the next node in the sequence.

#### Methods
- `constructor(arr?: T[])`: Creates a new LinkedList, optionally initialized with given elements 
- `append(item: T)`: Adds an element to the end of the list
- `prepend(item: T)`: Adds an element to the beginning of the list
- `delete(item: T)`: Removes the first occurrence of an element from the list
- `find(item: T)`: Returns the node containing the element, or null if not found
- `getSize()`: Returns the number of elements in the list
- `isEmpty()`: Returns true if the list has no elements
- `getHead()`: Returns the first node in the list or null if empty
- `getTail()`: Returns the last node in the list or null if empty
- `toArray()`: Converts the list to an array. Throws an error if the list contains a cycle
- `toString()`: Returns a string representation of the list with nodes connected by " -> "
- `insertAt(index: number, item: T)`: Inserts an element at the specified index. Throws an error if index is out of bounds
- `removeNodeAt(index: number)`: Removes the node at the specified index. Throws an error if index is out of bounds
- `getNodeAt(index: number)`: Gets the node at the specified index. Throws an error if index is out of bounds
- `searchNode(predicate: (data: T) => boolean)`: Finds first node that satisfies the given predicate, or null if none found
- `detectCycle()`: Checks if the list contains a cycle
- `copy()`: Creates a deep copy of the list. Throws an error if the list contains a cycle
- `clear()`: Removes all elements from the list

***

### DoublyLinkedList

A generic Doubly Linked List implementation where each node points to both the next and previous nodes in the sequence, enabling efficient bi-directional traversal.

#### Methods
- `constructor(arr?: T[])`: Creates a new DoublyLinkedList, optionally initialized with given elements
- `append(item: T)`: Adds an element to the end of the list
- `prepend(item: T)`: Adds an element to the beginning of the list
- `delete(item: T)`: Removes the first occurrence of an element from the list
- `find(item: T)`: Returns the node containing the element, or null if not found
- `getSize()`: Returns the number of elements in the list
- `isEmpty()`: Returns true if the list has no elements
- `getHead()`: Returns the first node in the list or null if empty
- `getTail()`: Returns the last node in the list or null if empty
- `toArray()`: Converts the list to an array. Throws an error if the list contains a cycle
- `toString()`: Returns a string representation of the list with nodes connected by " <-> "
- `insertAt(index: number, item: T)`: Inserts an element at the specified index. Throws an error if index is out of bounds
- `removeNodeAt(index: number)`: Removes the node at the specified index. Throws an error if index is out of bounds
- `getNodeAt(index: number)`: Gets the node at the specified index. Throws an error if index is out of bounds
- `searchNode(predicate: (data: T) => boolean)`: Finds first node that satisfies the given predicate, or null if none found
- `detectCycle()`: Checks if the list contains a cycle
- `copy()`: Creates a deep copy of the list. Throws an error if the list contains a cycle
- `clear()`: Removes all elements from the list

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

***

## React Hooks Library

The `@root/react-hooks` library provides a collection of custom React hooks for common use cases in React applications.

***

### useCurrentState

A hook that combines useState with a ref to provide both state management and immediate access to the current state value.
Useful when you need to access the most recent state value in callbacks, event handlers, or effects without stale closures.

#### Returns

`[T, React.Dispatch<React.SetStateAction<T>>, React.RefObject<T>]` - A tuple containing:

- The current state value
- A function to update the state
- A ref object that always contains the current state value

#### Example
```tsx
const Counter = () => {
  const [count, setCount, countRef] = useCurrentState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      // countRef.current will always have the latest value
      console.log('Current count:', countRef.current);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <button onClick={() => setCount(prev => prev + 1)}>
      Count: {count}
    </button>
  );
};
```

***

### usePersistedState

A hook that persists state in browser storage (localStorage by default). The state is automatically saved to storage whenever it changes and restored when the component mounts.

#### Parameters
- `key: string` - The key under which to store the value in storage
- `initialValue: T` - The initial state value
- `storage?: Storage` - Optional storage instance (defaults to localStorage)

#### Returns

`[T, (value: T) => void]` - A tuple containing:

- The current state value
- A function to update the state

#### Example
```tsx
// Using with localStorage (default)
const [count, setCount] = usePersistedState('counter', 0);
// Count will persist across page reloads
setCount(count + 1);

// Using with sessionStorage
const [user, setUser] = usePersistedState('user', null, window.sessionStorage);
```

***

### usePreviousState

A hook that returns the previous value of a state or prop. This is useful when you need to compare the current value with its previous value.

#### Parameters
- `value: T` - The current value whose previous state you want to track

#### Returns

`T | undefined` - The previous value (undefined on first render)

#### Example
```tsx
const Counter = () => {
  const [count, setCount] = useState(0);
  const previousCount = usePreviousState(count);

  return (
    <div>
      Current: {count}, Previous: {previousCount ?? 'None'}
    </div>
  );
};
```

***

### useFetch

A hook for making HTTP requests with built-in state management for loading, error, and data states.
Includes automatic cleanup on unmount and request cancellation support.

#### Parameters
- `url: string` - The URL to fetch from
- `options?: RequestInit` - Optional fetch options (headers, method, body, etc.)

#### Returns
An object containing:

- `data: T | null` - The response data, null if not yet loaded or on error
- `loading: boolean` - Whether the request is currently in progress
- `error: Error | null` - Any error that occurred during the fetch, null if successful
- `refetch: () => void` - Function to manually trigger a new fetch request

#### Example
```tsx
const UserProfile = ({ userId }) => {
  const { data, loading, error, refetch } = useFetch(`/api/users/${userId}`);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data) return null;

  return (
    <div>
      <h1>{data.name}</h1>
      <button onClick={refetch}>Refresh</button>
    </div>
  );
};
```
