
/**
 * Topic: Value vs Reference Behaviour
 * Phase: 01 - JavaScript & TypeScript
 */

// 01. Primitive value assignment

let originalValue = 100;
let copiedValue = originalValue;

copiedValue = 500;

console.log("Primitive:");
console.log(originalValue); // 100
console.log(copiedValue);  // 500

// 02. Object reference assignment

const originalUser = {
    name: "Dev",
    balance: 1000,
};

const copiedUser = originalUser;

copiedUser.balance = 5000;

console.log("\nObject Reference:");
console.log(originalUser); // balance: 5000
console.log(copiedUser);  // balance: 5000

// 03. Shallow copy

const userOne = {
    name: "Dev",
    balance: 1000,
};

const userTwo = { ...userOne };

userTwo.balance = 9000;

console.log("\nShallow Copy:");
console.log(userOne.balance); // 1000
console.log(userTwo.balance); // 9000

// 04. Nested object reference problem

const walletOne = {
    address: "0x123",
    details: {
        network: "Ethereum",
        balance: 1000,
    },
};

const walletTwo = { ...walletOne };

walletTwo.details.balance = 5000;

console.log("\nNested Reference:");
console.log(walletOne.details.balance); // 5000
console.log(walletTwo.details.balance); // 5000

// 05. Deep copy using structuredClone

const originalWallet = {
    address: "0xABC",
    details: {
        network: "Ethereum",
        balance: 1000,
    },
};

const independentWallet = structuredClone(originalWallet);

independentWallet.details.balance = 8000;

console.log("\nDeep Copy:");
console.log(originalWallet.details.balance); // 1000
console.log(independentWallet.details.balance); // 8000

// 06. Function argument behaviour

function updateBalance(wallet) {
    wallet.balance = 10000;
}

const account = {
    balance: 1000,
};

updateBalance(account);

console.log("\nFunction Mutation:");
console.log(account.balance); // 10000

// 07. Reassignment inside function

function replaceWallet(wallet) {
    wallet = {
        balance: 50000,
    };
}

replaceWallet(account);

console.log("\nFunction Reassignment:");
console.log(account.balance); // 10000
