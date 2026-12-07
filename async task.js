//Build a promise-based login check. Create a function login(username, password) that returns a promise. Resolve the Promise if the username is "admin" and the password is "12345",otherwise reject it with an "Invalid credentials" error. Use .then() to handle success and .catch() to handle the error.

const readline = require("readline/promises");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function login (username, password){
    return new Promise((resolve, reject)=>{
        if(username === "admin" && password === "12345"){
            resolve({
                success: true,
                message: "Login successful",
                user: username
            });
        }
        else{
            reject ("Fail")
        }
    })
}

// login("admi",345)
// .then((data)=>{console.log(data)})
// .catch((err)=>{ console.log(err)})

async function loginmain(){
    try
    {
     const username = (await rl.question("Enter username: ")).trim();
     const password = (await rl.question("Enter password: ")).trim();

    await login(username, password)
    .then((result)=>{
        console.log("Success:", result.message);
    })
    .catch(()=>{
        console.error("Login failed");
    });
    }
    finally
    {
        rl.close();
    }
}
loginmain();

