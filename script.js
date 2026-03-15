// let arr = [];
// for(let i = 0; i < 50; i++){
//   let randomNum = Math.floor(Math.random() * 100) - 50;
//   arr.push(randomNum);
// }
// let arr2 = [];
// let count = 0;
// for(let i = 0; i < arr.length; i++){
//   if(arr[i] >= -5 && arr[i] <= 5){
//     arr2.push(arr[i]);
//     count++;
//   }
// }
// console.log(arr2);
// console.log(count);


// let arr = [];
// for(let i = 0; i < 50; i++){
//   let randomNum = Math.floor(Math.random() * 100) - 50;
//   arr.push(randomNum);
// }
// let sum = 0;
// for(let num of arr){
//   if(num < 0){
//     sum += num;
//   }
// }
// console.log(sum);


// if(sum < -100){
//   let n = arr.filter(num => num > 0);
//   if(n.length > 0){
//     let minN = Math.min(...n);
//     sum += minN;
//   }else{
//     console.log("no pos nums");
//   }
// }
// console.log(sum);



// let n = Math.floor(Math.random() * 6) + 5;
// let arr = [];
// for(let i = 0; i < n; i++){
//   let randomNum = Math.floor(Math.random() * 100) - 50;
//   arr.push(randomNum);
// }
// console.log(arr);
// let arr2 = [];
// for(let i = 0; i < arr.length - 1; i++){
//   let el = arr[i + 1] - arr[i];
//   arr2.push(el);
// }
// console.log(arr2);



// let arr = [];
// while(true){
//   let word = prompt("Enter word:");
//   if(word === "") break;
//   arr.push(word);
// }
// let remove = prompt("Enter which word to change: ");
// let change = prompt("Enter change word: ");
// let count = 0;
// for(let i = 0; i < arr.length; i++){
//   if(arr[i] === remove){
//     arr[i] = change;
//   }
// }
// console.log(arr);





// let arr = [];
// let arr2 = [];
// for(let i = 0; i < 5; i++){
//   let randomNum = Math.floor(Math.random() * 10) - 1;
//   arr.push(randomNum);
//   let randomNum2 = Math.floor(Math.random() * 10) - 1;
//   arr2.push(randomNum2);
// }
// console.log(arr);
// console.log(arr2);

// let arr3 = [];
// for(let item of arr){
//   if(!arr3.includes(item)){
//     arr3.push(item);
//   }
// }
// for(let item of arr2){
//   if(!arr3.includes(item)){
//     arr3.push(item);
//   }
// }
// console.log(arr3);


// function f(a1, a2){
//   return [...new Set(a1.filter(item => a2.includes(item)))];
// }
// let res = f(arr, arr2)
// console.log(res);


// function f2(a1, a2){
//   return a1.filter(item => !a2.includes(item));
// }
// let res2 = f2(arr, arr2)
// console.log(res2);


let arr = [];
for(let i = 0; i < 20; i++){
  let randomNum = Math.floor(Math.random() * 201) - 100;
  arr.push(randomNum);
}
console.log(arr);

let evenArr = arr.filter(item => item % 2 === 0);
let notEvenArr = arr.filter(item => item % 2 !== 0);
console.log(evenArr);
console.log(notEvenArr);


notEvenArr.sort((a, b) => a - b);
console.log(evenArr.sort((a, b) => a - b));
console.log(notEvenArr);