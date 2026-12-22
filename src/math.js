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

export function mode(numbers) {
  const counts = new Map();
  let maxCount = 0;
  let modeValue;
  for (const n of numbers) {
    const c = (counts.get(n) || 0) + 1;
    counts.set(n, c);
    if (c > maxCount) {
      maxCount = c;
      modeValue = n;
    }
  }
  return modeValue;
}
