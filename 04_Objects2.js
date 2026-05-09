// const tinderUser = new Object()
const tinderUser ={}
//console.log(tinderUser)

tinderUser.id = "123abr"
tinderUser.name = "Sam"
tinderUser.isLoggedIn = false
//console.log(tinderUser);

const regularUser = {
    email: "sam@gmail.com",
    fullname: {
        userfullname: {
            firstname: "Sam",
        lastname : "Railey"
        }
    }
}

//console.log(regularUser.fullname.userfullname);


const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
//const obj3 = {...obj1,...obj2}
//const obj3 = Object.assign({}, obj1,obj2)
//const obj3 = {obj1, obj2}
//console.log(obj3)

// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser))
// console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty('isLoggedIn'));

const course ={
    coursename: "Js in hindi",
    price: "999",
    courseInstructor: "Arghya"
}

const {courseInstructor} = course

//console.log(courseInstructor);

//*******************************************************************//

//API
// {
// coursename: "Js in hindi";
//     price: "999";
//     courseInstructor: "Arghya"
// }



