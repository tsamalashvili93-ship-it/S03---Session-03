// Task 6 - Number Checker

const n = 45;

// ვარაუდი: 84 ლუწია
const isEven = n % 2 === 0;
// ვარაუდი: 84 კენტი არ არის
const isOdd = n % 2 !== 0;
// ვარაუდი: 84 იყოფა 3-ზე
const divBy3 = n % 3 === 0;
// ვარაუდი: 84 არ იყოფა 5-ზე
const divBy5 = n % 5 === 0;
// ვარაუდი: 84 ერთდროულად იყოფა 3-ზე და 5-ზე
const divBy3and5 = divBy3 && divBy5;
// ვარაუდი: 84-ის ბოლო ციფრია 4
const lastDigit = n % 10;
console.log("ლუწია:", isEven);
console.log("კენტია:", isOdd);
console.log("იყოფა 3-ზე:", divBy3);
console.log("იყოფა 5-ზე:", divBy5);
console.log("იყოფა 3-ზეც და 5-ზეც:", divBy3and5);
console.log("ბოლო ციფრი:", lastDigit);