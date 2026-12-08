// Part 1: The Nested Implementation

// Write a function checkoutNested(userId) using .then() and .catch() that performs the following steps:
// Fetch the user using fetchUser(userId).
// Fetch the user's cart using fetchCart(user.id).
// Calculate the total cost of the items in the cart.
// Process the payment using processPayment(user.balance, totalCost). (Hint: Because you need user.balance from step 1 and totalCost from step 2, you will likely need to nest .then() blocks here).
// Once payment succeeds, call awardLoyaltyPoints(user.tier, totalCost).
// Log a final receipt object containing: userName, transactionId, remainingBalance, and pointsEarned.
// Catch any errors anywhere in the flow and log "Checkout Failed: [Error Message]".

// Part 2: Error Recovery (Resilience)

// Modify your implementation so that if awardLoyaltyPoints fails (e.g., if you manually reject it to test), the checkout does not fail. Instead, catch the loyalty error specifically, default pointsEarned to 0, and still log the final receipt.

// Part 3: Refactoring ("Flattening the Pyramid")

// Deeply nested Promises become hard to read (often called the "Pyramid of Doom"). Refactor checkoutNested into a new function checkoutFlat(userId) that achieves the exact same result—including the Part 2 error recovery—without nesting .then() blocks (use flat promise chaining by passing data forward, or async/await).

const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function fetchUser(userId){
    return new Promise((resolve, reject)=>{
        setTimeout(function(){
            const user={
                id: userId,
                username: "Sup",
                balance: 5000,
                tier: "Gold"
            };
            if(user){
                resolve(user)
            }
            else{
                reject("User not found")
            }
        },2000);
    })
}
function fetchCart(userId){
    return new Promise((resolve,reject)=>{
        setTimeout(function(){
            const cart=[
                {item:"Table", price:500, quantity:1},
                {item:"Chair", price:200, quantity:4},
                {item:"Cupboard", price:100, quantity:2}
            ];
            if(cart.length>0){
                resolve(cart)
            }
            else{
                reject("Cart is empty")
            }
        },2000);
    })
}

function processPayment(balance, totalCost){
    return new Promise((resolve, reject)=>{
        setTimeout(function(){
            if(balance>=totalCost){
                resolve({
                    transactionId: "TXN123456",
                    remainingBalance: balance-totalCost
                });
            }else{
                reject("Insufficient balance")
            }
        },2000);
    });
}

function awardLoyaltyPoints(tier, totalCost){
    return new Promise((resolve, reject)=>{
        setTimeout(function(){
            let multiply=1;
            if(tier==="Gold"){
                multiply=2;
            }else if(tier==="Platinum"){
                multiply=3;
            }
            const points=Math.floor(totalCost/100)*multiply;
            resolve(points);
        },2000);
    });
}

function checkoutNested(userId){
    fetchUser(userId)
    .then(user=>{
        return fetchCart(user.id)
        .then(cart=>{
            const totalCost=cart.reduce((total, item)=>
                total+item.price*item.quantity,0
        );
        console.log("Total Cost:", totalCost);
        return processPayment(user.balance, totalCost)
        .then(payment=>{
            return awardLoyaltyPoints(user.tier, totalCost)
            .then(points=>{
                const receipt={
                    userName: user.username,
                    transactionId: payment.transactionId,
                    remainingBalance: payment.remainingBalance,
                    pointsEarned: points
                };
                console.log("\nCheckout Successful!");
                console.log("Receipt:", receipt);
            });
        });
    });
})
.catch(error => {
    console.log("Checkout Failed:", error.message);
    console.log("Receipt:", receipt);
    rl.close();
}); 
}
async function main() {
    const userId = Number(await rl.question("Enter your User ID: "));
    checkoutNested(userId);
}

main();





