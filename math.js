/** 
 * Math utilities for learning purposes
 * @file math.js
 * @author William Sampson
 */

/**
 * 
 * @param {number} a - First Number
 * @param {number} b - Second Number
 * @returns {number} Sum of a and b 
 */
export function add(a, b) {
    return a + b;
}

/**
 * 
 * @param {number} a - First Number
 * @param {number} b - Second Number
 * @returns {number} Difference of a and b
 */
export function subtract(a, b) {
    return a - b;
}

/**
 * 
 * @param {number} a - First Number
 * @param {number} b - Second Number
 * @returns {number} Product of a and b
 */
export function multiply(a, b) {
    return a * b;
}

/**
 * 
 * @param {number} a - Dividend
 * @param {number} b - Divisor
 * @returns {number} Quotient 
 * @throws {Error} If b is zero
 */
export function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }  
    return a / b;
} 

/**
 * 
 * @param {number} base - Base number
 * @param {number} exponent - Exponent
 * @returns {number} Base raised to exponent
 */
export function power(base, exponent) {
    return Math.pow(base, exponent);
}

/**
 * 
 * @param {number} n - Number to find the square root of
 * @returns {number} Square root 
 * @throws {Error} If n is negative
 */
export function sqrt(n) {
    if (n < 0) {
        throw new Error("Cannot calculate square root of negative number");
    }
    return Math.sqrt(n);
}

/**
 * 
 * @param {number} n - Number to find the factorial of
 * @returns {number} Factorial of n
 * @throws {Error} If n is negative
 */
export function factorial(n) {
    if (n < 0) {
        throw new Error("Factorial not defined for  negative number");
    }
    if (n === 0 || n === 1);
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    } 
    return result;
}



// Test the functions with console.log
console.log('Testing Math Functions:');
console.log("add(5, 3) =", add(5, 3)); // Should be 8
console.log("subtract(10, 4) =", subtract(10, 4)); // Should be 6
console.log("multiply(3, 7) =", multiply(3, 7)); // Should be 21
console.log("divide(20, 4) =", divide(20, 4)); // Should be 5
console.log('power(2,8) =', power(2, 8)); // Should be 8
console.log('sqrt(16) =', sqrt(16)); // Should be 4
console.log('factorial(5) =', factorial(5)); // Should be 120
