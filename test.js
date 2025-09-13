/**
 * Main entry point for lab 2
 * @file test.js
 * @author William Sampson  
 */

// Import functions from 
import * as math from './math.js';
import * as string from './string.js';
import * as arrays from './arrays.js';

console.log('=== Testing Math Functions ===');
console.log("add(5, 3) =", math.add(5, 3)); 
console.log("subtract(10, 4) =", math.subtract(10, 4)); 
console.log("multiply(3, 7) =", math.multiply(3, 7)); 
console.log("divide(20, 4) =", math.divide(20, 4)); 
console.log('power(2,8) =', math.power(2, 8)); 
console.log('sqrt(16) =', math.sqrt(16)); 
console.log('factorial(5) =', math.factorial(5)); 

console .log('\n=== Testing String Functions ===');
console.log('reverse("hello") =', string.reverse("hello"));
console.log('capitalize("JavaScript") =', string.capitalize("JavaScript"));
console.log('countVowels("hello world") =', string.countVowels("hello world"));
"test.js"
const duplicateArray = [1, 2, 2, 3, 3, 4];
console.log('removeDuplicates =', arrays.removeDuplicates(duplicateArray));