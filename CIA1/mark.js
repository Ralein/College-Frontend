const marks = [80, 65, 90, 45, 70];

const topper = marks.filter(m => m > 75);
const bonus = marks.map(m => m + 5);
const avg = marks.reduce((a, b) => a + b, 0) / marks.length;

console.log(topper);
console.log(bonus);
console.log(avg);