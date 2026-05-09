//singleton
//Object.create
//object literals

//const JsUser = {
  //  name : "Arghya",
    //age : 19,
 //   email : 'asdfgh@gmail.com',
   // location : "jaipur",
//}

//onsole.log(JsUser.email)     //first way of printing 
//Object.freeze(JsUser)          //use to mske it immutable or we can say unable to change 

//console.log(JsUser["email"])   //seond way of printing 


//###########################################

//symbol application in objects

//symbol is a special primitive data type used to create unique qnique keys for objects 

//const user = { 
//    name: "arghya"
//},
//user.name = "Rahul"
//console.log(user.name)
//
//the user name can be overwritten 

// const mySymbol = Symbol("id")

// const JsUser = {
// name:"Arghya",
// [mySymbol]: 1234
// }

//console.log(JsUser[mySymbol])

// JsUser.greetings = function(){
//     console.log("Hellow Js User");
// }

// JsUser.greetingsTwo = function(){
//     console.log(`Hellow Js User, ${this.name}`);
// }

// console.log(JsUser.greetings());
// console.log(JsUser.greetingsTwo());