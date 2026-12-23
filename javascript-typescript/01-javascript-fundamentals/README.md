# 01 – JavaScript Fundamentals

**Phase:** 01 – JavaScript & TypeScript  
**Level:** Advanced  
**Status:** In Progress

## Overview

This section covers essential JavaScript fundamentals required for professional Full-Stack Web3 development.

The focus is on understanding JavaScript behaviour, writing predictable code, handling objects and data, and developing strong programming fundamentals.

## Learning Objectives

- Understand variable declarations and scope.
- Differentiate primitive and reference data types.
- Understand value copying and reference behaviour.
- Learn JavaScript scope and hoisting.
- Use destructuring, spread and rest operators effectively.
- Write clean and reusable JavaScript code.

## Topics Covered

### 01. var, let and const

**File:** `01-var-let-const.js`

Concepts:
- Difference between var, let and const.
- Function scope vs block scope.
- Variable reassignment and redeclaration.
- Temporal Dead Zone (TDZ).
- Const with objects and arrays.

Key takeaway: Prefer const by default, let when reassignment is required, and avoid var in modern JavaScript.

### 02. Primitive vs Reference Data Types

**File:** `02-data-types.js`

Concepts:
- Primitive data types.
- Reference types (objects, arrays and functions).
- Primitive value copying.
- Object reference assignment.
- Object equality comparison.
- Shallow copying.

Key takeaway: Primitive values are copied independently, while assigning an object copies its reference value.

### 03. Value vs Reference Behaviour

**File:** `03-value-vs-reference.js`

Concepts:
- Primitive value assignment.
- Object reference assignment.
- Shallow copy.
- Nested object mutation.
- Deep copying using structuredClone().
- Object mutation through function arguments.
- Parameter reassignment.

Key takeaway: JavaScript passes arguments by value. For objects, the copied value is a reference to the same object.

### 04. Scope and Hoisting

**File:** `04-scope-and-hoisting.js`

Concepts:
- Global scope.
- Function scope.
- Block scope.
- Lexical scope.
- var hoisting.
- let and const Temporal Dead Zone.
- Function declaration hoisting.
- Function expression behaviour.
- Variable shadowing.

Key takeaway: Understand where variables are accessible and when they become available during execution.

### 05. Destructuring, Spread and Rest

**File:** `05-destructuring-spread-rest.js`

Concepts:
- Object destructuring.
- Array destructuring.
- Renaming variables.
- Default values.
- Spread with objects and arrays.
- Rest parameters.
- Rest in destructuring.
- Function argument destructuring.

Key takeaway: These features make JavaScript code cleaner and are widely used in modern application development.

## Practical Applications in Web3

These fundamentals are useful when working with:

- Wallet objects and account information.
- Blockchain transaction data.
- API responses and nested JSON.
- Transaction arrays and event logs.
- Function arguments and reusable utilities.
- Managing application and network configuration.

## Important Interview Topics

- Difference between var, let and const.
- Primitive vs reference data types.
- What is the Temporal Dead Zone?
- Explain lexical scope and hoisting.
- Shallow copy vs deep copy.
- Why does object equality return false for identical objects?
- How does JavaScript pass objects to functions?
- Difference between spread and rest operators.

## Completion Checklist

- [ ] 01 – var, let and const
- [ ] 02 – Primitive vs Reference Data Types
- [ ] 03 – Value vs Reference Behaviour
- [ ] 04 – Scope and Hoisting
- [ ] 05 – Destructuring, Spread and Rest

## Learning Standard

A topic is considered complete when:

1. The concept is understood without relying on memorised definitions.
2. Practical code examples are implemented and executed.
3. Output and behaviour can be explained.
4. Common interview questions can be answered.
5. The implementation is committed to GitHub.

---

**Next Section:** `02-closures-and-scope`

**Goal:** Build a strong understanding of JavaScript execution, scope and data handling before moving into asynchronous programming and TypeScript.