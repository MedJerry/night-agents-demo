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

export function divide(a, b) {
  if (b === 0) {
    throw new RangeError("Cannot divide by zero");
  }
  return a / b;
}
