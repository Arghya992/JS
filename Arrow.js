const user = {
    username: "Arghya",
    price : 234,

    welcomeMessage : function(){
console.log(`${this.username} , welcome to website`)
console.log(this)
    }
   
}
// user.welcomeMessage()
// user.username = "Aryan"
// user.welcomeMessage()
console.log(this)

function chai (){
    console.log(this);
}
//Arrow function

//const addTwo = (num1,num2) => num1 + num2
//     return num1 + num2 
//}

const addTwo = (num1,num2)=> (num1+ num2)
console.log(addTwo(2,3))