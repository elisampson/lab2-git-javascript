/**
 * Array utilites for Lab 2
 * @file 'arrays.js'
 * @author William Sampson
 */

/**
 * Sum all elements in  array
 * @param {number[]} arr - Array of numbers
 * @returns {number} Sum of elements
 */
export function sum(arr) {
    if (!Array.isArray(arr)) {
        throw new Error("Input must be an array");
    }
    return arr.reduce((acc, val) => acc + val, 0);
}

/**
 * Calculate the average of array
 * @param {number[]} arr - Array of numbers
 * @returns {number} Average of elements
 */
export function average(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        throw new Error("Input must be a non-empty array");
    }
    return sum(arr) / arr.length;
}


