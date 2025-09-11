/**
 * Main entry point for lab 2
 * @file index.js
 * @author William Sampson  
 */

// Import functions from 
import * as math from './math.js';
import * as string from './string.js';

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
console.log('isPalindrome("racecar") =', string.isPalindrome("racecar"));
console.log('isPalindrome("hello") =', string.isPalindrome("hello"));