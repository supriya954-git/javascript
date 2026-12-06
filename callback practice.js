
const readline = require("readline/promises");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Callback functions
function onSuccess() {
    console.log("Operation completed successfully!");
}

function onError() {
    console.log("Number is not prime!");
}

function onFinish() {
    console.log("Operation finished.");
}

// Check prime number
function primeNumber(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }

    return true;
}

// Check number using callbacks
function checkNumber(num) {
    if (primeNumber(num)) {
        onSuccess();
    } else {
        onError();
    }
}

// Main function
async function main() {

    const num = Number(await rl.question("Enter a number: "));

    if (!Number.isInteger(num) || num <= 1) {
        console.log("Enter a valid integer greater than 1.");
        rl.close();
        return;
    }

    let count = 0;

    const intervalId = setInterval(() => {

        count++;

        console.log(`\nAttempt ${count}/15`);
        checkNumber(num);

        if (count === 15) {
            clearInterval(intervalId);

            console.log("All 15 attempts completed!");

            setTimeout(() => {
                onFinish();
                rl.close();
            }, 7000);
        }

    }, 10000);

    // Execute the first attempt immediately
    count++;
    console.log(`\nAttempt ${count}/15`);
    checkNumber(num);
}

main().catch(error => {
    console.error(error);
    rl.close();
});
