// function sayMyName(){
// console.log("A")
// console.log("r")
// console.log("g")
// console.log("h")
// console.log("y")
// console.log("a")


//}
//sayMyName()

function addTwoNumbers(number1, number2){

// let result = (number1 + number2);
// return result
//after return no code works
return number1+number2
}

//addTwoNumbers(4,null)

const result = addTwoNumbers(3,5)

//console.log("Result",result)

function loginUserMessage(username){
    if(username === undefined){
console.log("Please enter a username")
    }
    //return`${username} just logged in`
}
//console.log(loginUserMessage("Arghya"))

function calculateCartPrice(val1,val2,...num1){
    return num1
}
console.log(calculateCartPrice(200,300,400,500,1000))

const user = {
    username:"Arghya",
    price:199
}
function handleObject(anyobject){

    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`)
}

//handleObject(user)

handleObject({
    username : "arghya",
    price : 3455432
})

const myNewArray = [200,300,400,500]
function returnSecondValue(getArray){

    return getArray[1]
}

console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200,300,400,500]));