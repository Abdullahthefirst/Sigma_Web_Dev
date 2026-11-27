// task1 + 2
let nums = [1, 2, 3, 4, 5, 6, 7]
// while (true) {
//     let x = prompt("Enter a number");
//     if (x == 0) {
//         break;
//     }
//     nums.push(x);
//     alert(nums)
// }
//task 3
// let x = nums.filter((e) => {
//     if (e % 10 == 0) {
//         return true
//     }
//     return false
// })
// console.log(x)

// task 4
// let x = nums.map((x) => {
//     return x ** 2;
// })
// console.log(x)

//task 5
console.log("The factorial of 7 is: ")
let y = nums.reduce((x, y) => {
    return x * y;
})
console.log(y)