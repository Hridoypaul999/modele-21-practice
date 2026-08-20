// // Problem Statement:
// // একটি array বানাও যেখানে student-এর নাম থাকবে এবং কতজন আছে সেটা কনসোল করবে।
// // Input:
// // ["Amina", "Rahim", "Karim", "Salma", "Rafi"]
// // Output:
// // Total student: 5
// // Problem Statement:
// // একটি tuple বানাও যেখানে একজন মানুষের নাম আর বয়স থাকবে।


// const students:String[] = ["Amina", "Rahim", "Karim", "Salma", "Rafi"]
// const mama = `Total student: ${students.length}`
// console.log(mama)


// // ---------------------------------task -4----------------------------
// const studen:[string,number] = ["Amina", 22]
// console.log(`${studen[0]} is ${studen[1]} years old`)




// -------------------------------------task 5--------------------------------------------
// const user: {
//   name: string;
//   email?: string;
// } = {
//   name: "Amina",
// //   email: "akash@gmail.com"
// };

// // console.log(`Name: ${user.name}, Email: ${user.email ?? "Not provided"}`);

// console.log(`Name: ${user.name} Email: ${user.email ?? "Not probided"}`);



// // -----------------------------------task 6-----------------------------
// function isEven(numbr:number): boolean {
//     if(numbr % 2 === 0){
//         return true
//     }
//     return false

// }

// console.log(isEven(8))

// // function isEven(num: number): boolean {
// //   return num % 2 === 0;
// // }

// // console.log(isEven(8));










// -----------------------------task 7---------------
// console.log(sumA (1,2,3,4,5,6))

// function sumA (...numbers:number[]){
//     let sum = 0;
//     for(const num of numbers){
//         sum += num;
//     }
//     return sum;
// //  console.log(numbers)
// }

// // console.log(sumAll(1,2,3,4,5,6))


// function sumAll(...numbers: number[]): number {
//   let sum = 0;

//   for (const num of numbers) {
//     sum += num;
//   }

//   return sum;
// }

// console.log(sumAll(1, 2, 3, 4));




// task----8------------------------------------------

// const first:number[] = [1,2,3];
// const secoud:number[] =[4,5,6];

// console.log([...first,...secoud])



// taks9------------------------------------------


// const num:n


//

// task===============================10---

// Problem Statement:
// একটি variable undefined হলে default value print করো।
// Input:
// username = undefined
// Output:
// Guest




const username:string|undefined ="hei";
const resul:string = username ??"Guest";
console.log(resul)