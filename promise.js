function askMoney(amt){
    var a = new Promise((resolve, reject)=>{
        console.log("dad told me to wait for few days")
        setTimeout(function(){
              console.log("dad give me money")
              resolve(amt)
              // reject
            //   console.log("data didn't give me money")
            //   reject(amt)
        },2000)
    })
    return a
}


function buyPhone(model){
    return new Promise(function(resolve, reject){
        console.log("I am at mobile shop to by mobile model ", model);
        console.log("I am waiting for mobile")
        setTimeout(function(){
            console.log("phone arrive at shop")
            resolve()
            // console.log("NOt found this model")
            // reject()
        }, 3000)
    })
}

function takePhoto(){
    return new Promise(function(resolve, reject){
        console.log("taking photo")
        setTimeout(function(){
            resolve("photo")
        })
    }, 4000)

}

function editPhot(){
    return new Promise(function(resolve, reject){

        setTimeout(()=>{

  console.log("edit Posted");
              reject()
        }, 0)
    })
}

askMoney(33000).then(data =>{
    return buyPhone("s20")
})
.then(data =>{
    console.log("successfully buy phone")
    return takePhoto()
})
.then(data =>{
    console.log("taken"+ data)
    return editPhot()
})
.then(data=>{
    console.log("edit photo")
})
.catch(err=>{
    console.log("No Money Provided")
    console.log(err)
})