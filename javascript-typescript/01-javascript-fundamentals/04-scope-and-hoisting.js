
/**
 * Topic: Scope and Hoisting
 * Phase: 01 - JavaScript & TypeScript
 */

// 01. Global Scope

const applicationName = "Web3 Wallet";

function showApplication() {
    console.log("Application:", applicationName);
}

showApplication();

// 02. Function Scope

function functionScope() {
    var userName = "Dev";
    console.log("Inside function:", userName);
}

functionScope();

// console.log(userName); // ReferenceError

// 03. Block Scope

if (true) {
    let network = "Ethereum";
    const chainId = 1;

    console.log("Network:", network);
    console.log("Chain ID:", chainId);
}

// console.log(network); // ReferenceError

// 04. Lexical Scope

function outerFunction() {
    const walletAddress = "0x123";

    function innerFunction() {
        console.log("Wallet:", walletAddress);
    }

    innerFunction();
}

outerFunction();

// 05. var Hoisting

console.log("Hoisted var:", userBalance);

var userBalance = 1000;

// 06. let Temporal Dead Zone

// Uncomment to test ReferenceError:
// console.log(transactionCount);
let transactionCount = 5;

// 07. Function Declaration Hoisting

displayMessage();

function displayMessage() {
    console.log("Function declaration is hoisted");
}

// 08. Function Expression Hoisting

// Uncomment to test ReferenceError:
// displayWallet();

const displayWallet = function () {
    console.log("Wallet function expression");
};

displayWallet();

// 09. Shadowing

const networkName = "Ethereum";

function changeNetwork() {
    const networkName = "Polygon";

    console.log("Inside:", networkName);
}

changeNetwork();

console.log("Outside:", networkName);
