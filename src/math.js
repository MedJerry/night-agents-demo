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

export function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
}

