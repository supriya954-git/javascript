//Bank Management System

//one user can be on multiple banks and one bank can have multiple users
//create account <-- create bank,
//user can fill kyc form
//deposit money (deposit monet to all bank once or one at a time)
//withdraw one at a time
//delete account one at a time (user will not be deleted only bank account will be deleted)


const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let banks = [];

// 1. CREATE BANK
function createBank(args) {

    const existingBank = banks.find(element => element.id === args.id);

    if (existingBank) {
        console.log("Bank ID already exists!");
        return;
    }

    banks = [...banks, args];
    console.log("Bank created successfully!");
}

// 2. VIEW ONE BANK
function viewOneBank(id) {

    const bank = banks.find(element => element.id === id);

    if (!bank) {
        console.log("Bank not found!");
        return;
    }

    console.log(bank);
}

// 3. VIEW ALL BANKS
function viewBanks() {

    if (banks.length === 0) {
        console.log("No banks available!");
        return;
    }

    banks.forEach(element => {
        console.log(`ID: ${element.id}, Name: ${element.name}`);
    });
}

// 4. UPDATE BANK
function updateBank(id, name) {

    const existingBank = banks.find(element => element.id === id);

    if (!existingBank) {
        console.log("Bank not found!");
        return;
    }

    banks = banks.map(element =>
        element.id === id ? { ...element, name: name } : element
    );

    console.log("Bank updated successfully!");
}

// 5. DELETE BANK
function deleteBank(id) {

    const existingBank = banks.find(element => element.id === id);

    if (!existingBank) {
        console.log("Bank not found!");
        return;
    }

    banks = banks.filter(element => element.id !== id);

    console.log("Bank deleted successfully!");
}

// 6. MAIN MENU
async function main() {

    let choice = "";

    try {

        while (choice !== "6") {

            console.log("\n====== BANK MANAGEMENT SYSTEM ======");
            console.log("1. Create Bank");
            console.log("2. View All Banks");
            console.log("3. View One Bank");
            console.log("4. Update Bank");
            console.log("5. Delete Bank");
            console.log("6. Exit");

            choice = await rl.question("Enter your choice: ");

            switch (choice) {

                case "1": {
                    const id = Number(await rl.question("Enter Bank ID: "));
                    const name = await rl.question("Enter Bank Name: ");

                    if (!Number.isInteger(id) || id <= 0 || !name.trim()) {
                        console.log("Please enter a valid ID and bank name!");
                        break;
                    }

                    createBank({ id, name });
                    break;
                }

                case "2":
                    viewBanks();
                    break;

                case "3": {
                    const id = Number(await rl.question("Enter Bank ID: "));
                    viewOneBank(id);
                    break;
                }

                case "4": {
                    const id = Number(await rl.question("Enter Bank ID: "));
                    const name = await rl.question("Enter New Bank Name: ");

                    if (!Number.isInteger(id) || !name.trim()) {
                        console.log("Invalid input!");
                        break;
                    }

                    updateBank(id, name);
                    break;
                }

                case "5": {
                    const id = Number(await rl.question("Enter Bank ID: "));
                    deleteBank(id);
                    break;
                }

                case "6":
                    console.log("Thank you for using Bank Management System!");
                    break;

                default:
                    console.log("Invalid choice! Please try again.");
            }
        }

    } finally {
        rl.close();
    }
}

main().catch(console.error);
