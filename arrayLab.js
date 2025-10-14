// let student1 = "Ankur"
// let student2 = "Komal"
// let student3 = "Aradhya"
// let student4 = "moon"
// let student5 = "bhavya"


// printStudentName(student1)
// printStudentName(student2)
// printStudentName(student3)
// printStudentName(student4)
// printStudentName(student5)



// function printStudentName(studnet) {
//     console.log(studnet)
// }



let a = 10
let b = 20
let c = 10
let d = 1
let e = 12
let f = 4
let g = 9


function isEven(num)
{
    return num % 2 == 0;

}

// console.log(isEven(a));
// console.log(isEven(b));
// console.log(isEven(c));
// console.log(isEven(d));
// console.log(isEven(e));
// console.log(isEven(f));
// console.log(isEven(g));


let x = [10,20,10,1,12,4,9];


// console.log(isEven(x[0]));
// console.log(isEven(x[1]));
// console.log(isEven(x[2]));
// console.log(isEven(x[3]));
// console.log(isEven(x[4]));
// console.log(isEven(x[5]));
// console.log(isEven(x[6]));

console.log("---for--loop")


for (let i = 0 ; i < x.length ; i = i+1 ) {
    console.log(isEven(x[i]));
}
