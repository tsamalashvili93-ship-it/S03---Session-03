// Task 5 - Weekday Calculator

const today = 2;
const days = 25;

// ვარაუდი: 25 დღის შემდეგ იქნება შაბათი (5)
const futureDay = (today + days) % 7;

// ვარაუდი: 100 დღის შემდეგ იქნება ორშაბათი (0)
const futureDay2 = (today + 100) % 7;
console.log("25 დღის შემდეგ:", futureDay);
console.log("100 დღის შემდეგ:", futureDay2);
