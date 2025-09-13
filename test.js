// const {genetateRandomNumber , celciusToFahrenheit} = require('./utils');

// console.log(`Randonm Number: ${genetateRandomNumber()}`)
// console.log(`Fahrenheit: ${celciusToFahrenheit(0)}`)

import  getPosts, {getPostsLength}  from "./postontroller.js";

console.log(`Posts Length: ${getPostsLength()}`)

console.log(getPosts());