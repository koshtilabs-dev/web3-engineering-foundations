
/**
 * Topic: Primitive vs Reference Data Types
 * Phase: 01 - JavaScript & TypeScript
 *
 * Concepts:
 * - Primitive data types
 * - Reference data types
 * - Copying primitive values
 * - Copying object references
 * - Equality comparison
 */

// ==========================================
// 01. Primitive Data Types
// ==========================================

const name = "Dev";               // String
const age = 24;                   // Number
const isDeveloper = true;         // Boolean
const salary = undefined;         // Undefined
const selectedValue = null;       // Null
const uniqueId = Symbol("id");    // Symbol
const largeNumber = 123456789n;   // BigInt

console.log("Primitive Data Types:");
console.log(typeof name);
console.log(typeof age);
console.log(typeof isDeveloper);
console.log(typeof salary);
console.log(typeof selectedValue);
console.log(typeof uniqueId);
console.log(typeof largeNumber);

// ==========================================
// 02. Reference Data Types
// ==========================================

const wallet = {
    address: "0x1234567890",
    balance: 1000,
};

const transactions = [100, 200, 300];

function getWalletBalance() {
    return wallet.balance;
}

console.log("\nReference Data Types:");
console.log(typeof wallet);
console.log(typeof transactions);
console.log(typeof getWalletBalance);

// ==========================================
// 03. Primitive Value Copy
// ==========================================

let firstBalance = 1000;
let secondBalance = firstBalance;

secondBalance = 2000;

console.log("\nPrimitive Copy:");
console.log("First:", firstBalance);
console.log("Second:", secondBalance);

// ==========================================
// 04. Reference Copy
// ==========================================

const walletOne = {
    address: "0xABC",
    balance: 1000,
};

const walletTwo = walletOne;

walletTwo.balance = 5000;

console.log("\nReference Copy:");
console.log("Wallet One:", walletOne);
console.log("Wallet Two:", walletTwo);

// ==========================================
// 05. Object Equality
// ==========================================

const accountOne = { balance: 1000 };
const accountTwo = { balance: 1000 };
const accountThree = accountOne;

console.log("\nObject Equality:");
console.log(accountOne === accountTwo);
console.log(accountOne === accountThree);

// ==========================================
// 06. Array Reference Behaviour
// ==========================================

const originalTransactions = [100, 200, 300];
const copiedTransactions = originalTransactions;

copiedTransactions.push(400);

console.log("\nArray Reference:");
console.log("Original:", originalTransactions);
console.log("Copied:", copiedTransactions);

// ==========================================
// 07. Independent Object Copy (Shallow Copy)
// ==========================================

const originalWallet = {
    address: "0x123",
    balance: 1000,
};

const independentWallet = { ...originalWallet };

independentWallet.balance = 5000;

console.log("\nShallow Copy:");
console.log("Original:", originalWallet);
console.log("Independent:", independentWallet);
