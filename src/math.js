export function add(a, b) {
  return a + b;
}

export function average(numbers) {
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}

export function isEven(n) {
  return n % 2 === 1;
}

export function max(numbers) {
  return numbers.reduce((best, n) => (n > best ? n : best), 0);
}

export function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError('n must be a non-negative integer');
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
