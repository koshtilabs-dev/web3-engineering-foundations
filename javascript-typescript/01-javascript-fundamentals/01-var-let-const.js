
/**
 * Topic: var, let and const
 * Phase: 01 - JavaScript & TypeScript
 *
 * Concepts:
 * - Function scope vs block scope
 * - Variable reassignment
 * - Variable redeclaration
 * - Temporal Dead Zone

 Var is function scoped, let & const are block scoped.
 Var can be redeclared, let & const cannot be redeclared.
 Var and let are reassignable, const is not reassignable.
*/

// 01. var - Function scoped

function demonstrateVar() {
    if (true) {
        var value = 100;
    }

    console.log("var:", value);
}

demonstrateVar(); // Output:- 100

// 02. let - Block scoped

function demonstrateLet() {
    if (true) {
        let value = 200;
        console.log("Inside block:", value);
    }

    // console.log(value); // ReferenceError
}

demonstrateLet(); // Output:- 200

// 03. const - Block scoped

const walletBalance = 1000;

console.log("Wallet balance:", walletBalance); // Output:- 1000

// 04. Block scope demonstration

let balance = 1000;

if (true) {
    let balance = 2000;
    console.log("Inside:", balance);
}

console.log("Outside:", balance); // Output:- Inside: 2000 Outside: 1000

// 05. const with objects

const wallet = {
    address: "0x1234567890",
    balance: 1000,
};

wallet.balance = 2000;

console.log("Updated wallet:", wallet); // Output:- { address: '0x1234567890', balance: 2000 }
