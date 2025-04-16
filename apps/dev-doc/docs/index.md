# Data Structures Library Documentation

This documentation covers the data structures available in the `@root/data-structures` library.

## Stack

A last-in-first-out (LIFO) data structure implementation.

### Methods
- `push(item: T)`: Adds an item to the top of the stack
- `pop()`: Removes and returns the top item from the stack
- `peek()`: Returns the top item without removing it
- `isEmpty()`: Returns true if the stack is empty
- `size()`: Returns the number of items in the stack
- `copy()`: Creates a deep copy of the stack

## Queue

A first-in-first-out (FIFO) data structure implementation.

### Methods
- `enqueue(item: T)`: Adds an item to the back of the queue
- `dequeue()`: Removes and returns the front item from the queue
- `peek()`: Returns the front item without removing it
- `isEmpty()`: Returns true if the queue is empty
- `size()`: Returns the number of items in the queue
- `copy()`: Creates a deep copy of the queue

## LinkedList

A singly linked list implementation.

### Methods
- `append(item: T)`: Adds an item to the end of the list
- `prepend(item: T)`: Adds an item to the beginning of the list
- `delete(item: T)`: Removes the first occurrence of an item
- `find(item: T)`: Returns the node containing the item or null if not found
- `getSize()`: Returns the number of items in the list
- `getHead()`: Returns the first node in the list
- `toArray()`: Converts the list to an array
- `insertAt(index: number, item: T)`: Inserts an item at the specified index
- `removeNodeAt(index: number)`: Removes the node at the specified index
- `detectCycle()`: Checks if the list contains a cycle
- `copy()`: Creates a deep copy of the list
- `clear()`: Removes all items from the list

## DoublyLinkedList

A doubly linked list implementation where nodes have references to both next and previous nodes.

### Methods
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
- `searchNode(predicate: (data: T) => boolean)`: Finds a node that satisfies the given predicate
- `detectCycle()`: Checks if the list contains a cycle
- `copy()`: Creates a deep copy of the list
- `clear()`: Removes all items from the list

All data structures are generic and can work with any data type T. The implementations include proper error handling for operations like accessing empty structures or invalid indices.
