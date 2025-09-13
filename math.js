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
    if ((typeof a !== 'number') || (typeof b !== 'number')) {
        throw new Error("Add numbers only");
    }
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



