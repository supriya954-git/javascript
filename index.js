function askforMoney(amount){
    setTimeout(()=>{
        console.log("10 min");
    }, 10000)
}

function gotoshop(){
    setTimeout(()=>{
        console.log("20 min")
    }, 30000)
}

function searchFormobile(){
    setTimeout(()=>{
        console.log("10min")
    }, 1000)
}

function main(callback){
    callback()
    return function(callback2){
        callback2()
        return function(callback3){
            callback3()
        }
    }
}

main(askforMoney)(gotoshop)(searchFormobile)
