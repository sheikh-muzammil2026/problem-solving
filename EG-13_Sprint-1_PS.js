/**
 * 01. Check if a Year is a Leap Year
 * @param {number} year
 * @return {boolean}
 */
function isLeapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    return true;
  }
  return false;
}

/**
 * 02. Generate Fibonacci Sequence Up to N Terms
 * @param {number} n
 * @return {number[]}
 */
function generateFibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const fib = [0, 1];
  for (let i = 2; i < n; i++) {
    fib.push(fib[i - 1] + fib[i - 2]);
  }
  return fib;
}

/**
 * 03. Calculate the Greatest Common Divisor (GCD)
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function findGCD(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

/**
 * 04. Calculate the Least Common Multiple (LCM)
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function findLCM(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / findGCD(a, b);
}

/**
 * 05. Check if a Number is Prime
 * @param {number} num
 * @return {boolean}
 */
function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;

  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
}

/**
 * 06. Merge Two Sorted Arrays into One Sorted Array
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
function mergeSortedArrays(arr1, arr2) {
  const merged = [];
  let i = 0;
  let j = 0;

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      merged.push(arr1[i]);
      i++;
    } else {
      merged.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    merged.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    merged.push(arr2[j]);
    j++;
  }

  return merged;
}

/**
 * 07. Find the Median of an Unsorted Array
 * @param {number[]} nums
 * @return {number}
 */
function findMedian(nums) {
  if (nums.length === 0) return 0;
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  } else {
    return sorted[mid];
  }
}

/**
 * 08. Find the Second Largest Number in an Array
 * @param {number[]} nums
 * @return {number|null}
 */
function findSecondLargest(nums) {
  let first = -Infinity;
  let second = -Infinity;

  for (let num of nums) {
    if (num > first) {
      second = first;
      first = num;
    } else if (num > second && num < first) {
      second = num;
    }
  }

  return second === -Infinity ? null : second;
}

/**
 * 09. Find Most Frequent Element (Mode) in an Array
 * @param {Array} arr
 * @return {*}
 */
function findMode(arr) {
  if (arr.length === 0) return null;

  const frequencyMap = {};
  let maxCount = 0;
  let mode = null;

  for (let item of arr) {
    frequencyMap[item] = (frequencyMap[item] || 0) + 1;
    if (frequencyMap[item] > maxCount) {
      maxCount = frequencyMap[item];
      mode = item;
    }
  }

  return mode;
}

/**
 * 10. Natural Sorting of Strings with Embedded Numbers
 * @param {string[]} arr
 * @return {string[]}
 */
function naturalSort(arr) {
  return [...arr].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
  );
}
