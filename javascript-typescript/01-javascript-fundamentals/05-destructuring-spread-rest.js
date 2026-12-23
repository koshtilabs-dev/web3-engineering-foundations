
/**
 * Topic: Destructuring, Spread and Rest
 * Phase: 01 - JavaScript & TypeScript
 */

// 01. Object Destructuring

const wallet = {
    address: "0x123456",
    balance: 5000,
    network: "Ethereum",
};

const { address, balance, network } = wallet;

console.log("Object Destructuring:");
console.log(address, balance, network);

// 02. Rename Destructured Variables

const { address: walletAddress } = wallet;

console.log("Renamed Address:", walletAddress);

// 03. Default Values

const transaction = {
    hash: "0xABC123",
};

const { hash, status = "pending" } = transaction;

console.log("Transaction:", hash, status);

// 04. Array Destructuring

const supportedNetworks = [
    "Ethereum",
    "Polygon",
    "Arbitrum",
];

const [firstNetwork, secondNetwork] = supportedNetworks;

console.log("Networks:");
console.log(firstNetwork);
console.log(secondNetwork);

// 05. Spread with Objects

const walletDetails = {
    address: "0x123",
    balance: 1000,
};

const updatedWallet = {
    ...walletDetails,
    balance: 5000,
    network: "Ethereum",
};

console.log("Spread Object:", updatedWallet);

// 06. Spread with Arrays

const oldTransactions = [100, 200, 300];

const newTransactions = [
    ...oldTransactions,
    400,
    500,
];

console.log("Spread Array:", newTransactions);

// 07. Rest Parameters

function calculateTotal(...amounts) {
    return amounts.reduce((total, amount) => total + amount, 0);
}

console.log("Total:", calculateTotal(100, 200, 300, 400));

// 08. Rest in Destructuring

const user = {
    name: "Dev",
    role: "Developer",
    experience: 4,
    location: "Ahmedabad",
};

const { name, ...otherDetails } = user;

console.log("Name:", name);
console.log("Other Details:", otherDetails);

// 09. Function Argument Destructuring

function displayTransaction({ hash, amount, status }) {
    console.log("Transaction Hash:", hash);
    console.log("Amount:", amount);
    console.log("Status:", status);
}

displayTransaction({
    hash: "0x98765",
    amount: 250,
    status: "confirmed",
});
